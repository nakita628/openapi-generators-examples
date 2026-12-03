import { Elysia, t } from 'elysia'
import { GetAuthorizationByUserResponseSchema } from '../../components/schemas'
import { AuthorizationModel } from './model'

export const authorization = new Elysia()
  .model({ GetAuthorizationByUserResponse: GetAuthorizationByUserResponseSchema })
  .get('/authorization/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthorizationModel.getAuthorizationByUserQuery,
    response: {
      200: 'GetAuthorizationByUserResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary:
        'NEW Gets the authorization scopes that the specified user has granted the application.',
      description:
        'NEW Gets the authorization scopes that the specified user(s) have granted the application.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      operationId: 'get-authorization-by-user',
      security: [{ twitch_auth: [] }],
    },
  })
