import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetAuthorizationByUserResponseSchema } from '../components'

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

export const authorizationHandler = new Hono().get(
  '/authorization/users',
  describeRoute({
    summary:
      'NEW Gets the authorization scopes that the specified user has granted the application.',
    description:
      'NEW Gets the authorization scopes that the specified user(s) have granted the application.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    tags: ['Users'],
    externalDocs: {
      description: 'Get Authorization By User',
      url: 'https://dev.twitch.tv/docs/api/reference#get-authorization-by-user',
    },
    operationId: 'get-authorization-by-user',
    responses: {
      '200': {
        description: 'Successfully retrieved user authorization.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetAuthorizationByUserResponseSchema)),
            examples: {
              Example: {
                description:
                  "_Request:_\n\nGets the authorized scopes for the TwitchDev user and the TwitchRivals user.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/authorization/users?user_id=141981764&user_id=197886470' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                value: {
                  data: [
                    {
                      user_id: '141981764',
                      user_name: 'TwitchDev',
                      user_login: 'twitchdev',
                      scopes: ['bits:read', 'channel:bot', 'channel:manage:predictions'],
                      has_authorized: true,
                    },
                    {
                      user_id: '197886470',
                      user_name: 'TwitchRivals',
                      user_login: 'twitchrivals',
                      scopes: [],
                      has_authorized: false,
                    },
                  ],
                },
              },
            },
          },
        },
      },
      '400': { description: 'Request is malformed - invalid parameters or missing parameters.' },
      '401': {
        description:
          '* The access token is not valid.\n* Authorization header is required and must specify an app access token.',
      },
      '403': {
        description: 'The client-id in the header must match the client ID in the access token.',
      },
      '500': { description: 'Internal Server Error.' },
    },
    security: [{ twitch_auth: [] }],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ user_id: Type.Array(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
