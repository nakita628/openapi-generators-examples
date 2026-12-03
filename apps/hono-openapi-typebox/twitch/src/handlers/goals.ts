import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetCreatorGoalsResponseSchema } from '../components'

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

export const goalsHandler = new Hono().get(
  '/goals',
  describeRoute({
    summary: 'Gets the broadcaster’s list of active goals.',
    description:
      'Gets the broadcaster’s list of active goals. Use this endpoint to get the current progress of each goal.\n\nInstead of polling for the progress of a goal, consider [subscribing](https://dev.twitch.tv/docs/eventsub/manage-subscriptions) to receive notifications when a goal makes progress using the [channel.goal.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelgoalprogress) subscription type. [Read More](https://dev.twitch.tv/docs/api/goals#requesting-event-notifications)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:goals** scope.',
    tags: ['Goals'],
    externalDocs: {
      description: 'Get Creator Goals',
      url: 'https://dev.twitch.tv/docs/api/reference#get-creator-goals',
    },
    operationId: 'get-creator-goals',
    responses: {
      '200': {
        description: 'Successfully retrieved the broadcaster’s goals.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetCreatorGoalsResponseSchema)),
            examples: {
              Example: {
                description:
                  "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/goals?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n```bash\n# Twitch CLI example that gets the broadcaster's goals.\n\ntwitch api get /goals -q broadcaster_id=141981764\n```",
                value: {
                  data: [
                    {
                      id: '1woowvbkiNv8BRxEWSqmQz6Zk92',
                      broadcaster_id: '141981764',
                      broadcaster_name: 'TwitchDev',
                      broadcaster_login: 'twitchdev',
                      type: 'follower',
                      description: 'Follow goal for Helix testing',
                      current_amount: 27062,
                      target_amount: 30000,
                      created_at: '2021-08-16T17:22:23Z',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
      '401': {
        description:
          '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:read:goals** scope.\n* The ID in _broadcaster\\_id_ must match the user ID in the user access token.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
      },
    },
    security: [{ twitch_auth: ['channel:read:goals'] }],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
