import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  ReactionCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { ReactionsModel } from './model'

export const reactions = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    ReactionCompact: ReactionCompactSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/reactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReactionsModel.getReactionsOnObjectQuery,
    response: {
      200: ReactionsModel.getReactionsOnObjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Reactions'],
      summary: 'Get reactions with an emoji base on an object.',
      description: 'Returns the reactions with a specified emoji base character on the object.',
      operationId: 'getReactionsOnObject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
