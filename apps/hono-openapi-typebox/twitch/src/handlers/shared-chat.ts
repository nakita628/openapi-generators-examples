import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetSharedChatSessionResponseSchema } from '../components'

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

export const sharedChatHandler = new Hono().get(
  '/shared_chat/session',
  describeRoute({
    summary: 'Retrieves the active shared chat session for a channel.',
    description:
      'Retrieves the active shared chat session for a channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/cli/token-command/#app-access-token) or [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
    tags: ['Chat'],
    externalDocs: {
      description: 'Get Shared Chat Session',
      url: 'https://dev.twitch.tv/docs/api/reference#get-shared-chat-session',
    },
    operationId: 'get-shared-chat-session',
    responses: {
      '200': {
        description:
          'Successfully retrieved the shared chat session. Returns an empty array if the broadcaster\\_id in the request isn’t in a shared chat session.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetSharedChatSessionResponseSchema)),
            examples: {
              Example: {
                description:
                  "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/shared_chat/session?broadcaster_id=198704263'  \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                value: {
                  data: [
                    {
                      session_id: '359bce59-fa4e-41a5-bd6f-9bc0c8360485',
                      host_broadcaster_id: '198704263',
                      participants: [
                        { broadcaster_id: '198704263' },
                        { broadcaster_id: '487263401' },
                      ],
                      created_at: '2024-09-29T19:45:37Z',
                      updated_at: '2024-09-29T19:45:37Z',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      '400': { description: 'The ID in the `broadcaster_id` query parameter is not valid.' },
      '401': {
        description:
          '* The OAuth token is not valid.\n* The Authorization header is required and must contain a user access token.',
      },
      '500': { description: 'Internal Server Error.' },
    },
    security: [{ twitch_auth: [] }],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
