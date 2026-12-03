import { Elysia } from 'elysia'
import { InterestSchema, PinterestLibErrorSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ Interest: InterestSchema, PinterestLibError: PinterestLibErrorSchema })
  .get('/users/:username/interests/follow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userAccountFollowedInterestsParams,
    query: UsersModel.userAccountFollowedInterestsQuery,
    response: {
      200: UsersModel.userAccountFollowedInterestsResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['user_account'],
      summary: 'List following interests',
      description: "Get a list of a user's following interests in one place.",
      operationId: 'user_account/followed_interests',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
