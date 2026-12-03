import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StartARaidResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const raidsHandler = new Hono()
  .post(
    '/raids',
    describeRoute({
      summary: 'Raid another channel by sending the broadcaster’s viewers to the targeted channel.',
      description:
        'Raid another channel by sending the broadcaster’s viewers to the targeted channel.\n\nWhen you call the API from a chat bot or extension, the Twitch UX pops up a window at the top of the chat room that identifies the number of viewers in the raid. The raid occurs when the broadcaster clicks **Raid Now** or after the 90-second countdown expires.\n\nTo determine whether the raid successfully occurred, you must subscribe to the [Channel Raid](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelraid) event. For more information, see [Get notified when a raid begins](https://dev.twitch.tv/docs/api/raids#get-notified-when-a-raid-begins).\n\nTo cancel a pending raid, use the [Cancel a raid](https://dev.twitch.tv/docs/api/reference#cancel-a-raid) endpoint.\n\n**Rate Limit**: The limit is 10 requests within a 10-minute window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:raids** scope.',
      tags: ['Raids'],
      externalDocs: {
        description: 'Start a raid',
        url: 'https://dev.twitch.tv/docs/api/reference#start-a-raid',
      },
      operationId: 'start-a-raid',
      responses: {
        '200': {
          description:
            'Successfully requested to start a raid. To determine whether the raid successfully occurred (that is, the broadcaster clicked **Raid Now** or the countdown expired), you must subscribe to the [Channel Raid](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelraid) event.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartARaidResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/raids?from_broadcaster_id=12345678&to_broadcaster_id=87654321' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
                  value: { data: [{ created_at: '2022-02-18T07:20:50.52Z', is_mature: false }] },
                },
              },
            },
          },
        },
        '400': {
          description:
            "* The raiding broadcaster is blocked from the targeted channel.\n* The targeted channel doesn't accept raids from this broadcaster.\n* There are too many viewers in the raiding party.\n* The IDs in _from\\_broadcaster\\_id_ and _to\\_broadcaster\\_id_ cannot be the same ID.\n* The ID in the _from\\_broadcaster\\_id_ query parameter is not valid.\n* The ID in the _to\\_broadcaster\\_id_ query parameter is not valid.",
        },
        '401': {
          description:
            '* The ID in _from\\_broadcaster\\_id_ must match the user ID found in the request’s OAuth token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:raids** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': { description: '* The targeted channel was not found.' },
        '409': {
          description: '* The broadcaster is already in the process of raiding another channel.',
        },
        '429': {
          description:
            '* The broadcaster exceeded the number of raid requests that they may make. The limit is 10 requests within a 10-minute window.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:raids'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from_broadcaster_id: Type.Optional(Type.String()),
          to_broadcaster_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/raids',
    describeRoute({
      summary: 'Cancel a pending raid.',
      description:
        'Cancel a pending raid.\n\nYou can cancel a raid at any point up until the broadcaster clicks **Raid Now** in the Twitch UX or the 90-second countdown expires.\n\n**Rate Limit**: The limit is 10 requests within a 10-minute window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:raids** scope.',
      tags: ['Raids'],
      externalDocs: {
        description: 'Cancel a raid',
        url: 'https://dev.twitch.tv/docs/api/reference#cancel-a-raid',
      },
      operationId: 'cancel-a-raid',
      responses: {
        '204': {
          description:
            "The pending raid was successfully canceled.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/raids?broadcaster_id=12345678' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
        },
        '400': { description: '* The ID in the _broadcaster\\_id_ query parameter is not valid.' },
        '401': {
          description:
            '* The ID in _broadcaster\\_id_ must match the user ID found in the request’s OAuth token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:raids** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': { description: "* The broadcaster doesn't have a pending raid to cancel." },
        '429': {
          description:
            '* The broadcaster exceeded the number of raid requests that they may make. The limit is 10 requests within a 10-minute window.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:raids'] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
