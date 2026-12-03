import { Elysia } from 'elysia'
import {
  AccessTokenIdListResponseSchema,
  AccessTokenIdResponseSchema,
  AccessTokenRequestSchema,
  ExceptionSchema,
} from '../../components/schemas'
import { ListalltokenidsModel } from './model'

export const listalltokenids = new Elysia()
  .model({
    AccessTokenIdListResponse: AccessTokenIdListResponseSchema,
    AccessTokenIdResponse: AccessTokenIdResponseSchema,
    AccessTokenRequest: AccessTokenRequestSchema,
    Exception: ExceptionSchema,
  })
  .put('/listAllTokenIds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessTokenRequest',
    response: { 200: 'AccessTokenIdListResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Authentication API'],
      summary: 'API to list all the access tokens Id.',
      description:
        'An endpoint which allows you to view all active access tokens associated with your Client ID and Client Secret ID.',
      operationId: 'listAllTokenIds',
    },
  })
