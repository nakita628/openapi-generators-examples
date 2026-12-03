import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SendWhisperBodySchema } from '../components'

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

export const whispersHandler = new Hono().post(
  '/whispers',
  describeRoute({
    summary: 'Sends a whisper message to the specified user.',
    description:
      'Sends a whisper message to the specified user.\n\nNOTE: The user sending the whisper must have a verified phone number (see the **Phone Number** setting in your [Security and Privacy](https://www.twitch.tv/settings/security) settings).\n\nNOTE: The API may silently drop whispers that it suspects of violating Twitch policies. (The API does not indicate that it dropped the whisper; it returns a 204 status code as if it succeeded.)\n\n**Rate Limits**: You may whisper to a maximum of 40 unique recipients per day. Within the per day limit, you may whisper a maximum of 3 whispers per second and a maximum of 100 whispers per minute.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:whispers** scope.',
    tags: ['Whispers'],
    externalDocs: {
      description: 'Send Whisper',
      url: 'https://dev.twitch.tv/docs/api/reference#send-whisper',
    },
    operationId: 'send-whisper',
    responses: {
      '204': {
        description:
          "Successfully sent the whisper message or the message was silently dropped.\n\n__Examples__\n\n_Request:_\n\nSend the user a whisper message.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/whispers?from_user_id=123&to_user_id=456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t' \\\n-H 'Content-Type: application/json' \\\n-d '{\"message\":\"hello\"}'\n```",
      },
      '400': {
        description:
          "* The ID in the _from\\_user\\_id_ and _to\\_user\\_id_ query parameters must be different.\n* The `message` field must not contain an empty string.\n* The user that you're sending the whisper to doesn't allow whisper messages (see the **Block Whispers from Strangers** setting in your [Security and Privacy](https://www.twitch.tv/settings/security) settings).\n* Whisper messages may not be sent to suspended users.\n* The ID in the _from\\_user\\_id_ query parameter is not valid.\n* The ID in the _to\\_user\\_id_ query parameter is not valid.",
      },
      '401': {
        description:
          '* The user in the _from\\_user\\_id_ query parameter must have a verified phone number.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:manage:whispers** scope.\n* The access token is not valid.\n* This ID in _from\\_user\\_id_ must match the user ID in the user access token.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
      },
      '403': {
        description:
          "* Suspended users may not send whisper messages.\n* The account that's sending the message doesn't allow sending whispers.",
      },
      '404': { description: '* The ID in _to\\_user\\_id_ was not found.' },
      '429': {
        description:
          '* The sending user exceeded the number of whisper requests that they may make. See Rate Limits for this endpoint above.',
      },
    },
    security: [{ twitch_auth: ['user:manage:whispers'] }],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ from_user_id: Type.String(), to_user_id: Type.String() })),
  ),
  validator('json', toStandardSchemaV1(SendWhisperBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
