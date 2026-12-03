import { Elysia } from 'elysia'
import { ErrorResponseSchema } from '../../components/schemas'
import { DaemonsModel } from './model'

export const daemons = new Elysia()
  .model({ ErrorResponse: ErrorResponseSchema })
  .get('/daemons/:daemon/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: DaemonsModel.getDaemonTokenParams,
    response: {
      200: DaemonsModel.getDaemonTokenResponse200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
    },
    detail: {
      tags: ['daemon'],
      summary: 'Get a token for opening a daemon connection',
      operationId: 'getDaemonToken',
    },
  })
