import { Elysia } from 'elysia'
import { ErrorSchema, SessionDeleteSchema } from '../../components/schemas'
import { SessionModel } from './model'

export const session = new Elysia()
  .model({ Error: ErrorSchema, SessionDelete: SessionDeleteSchema })
  .delete('/session/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SessionModel.DELETE_SessionParams,
    headers: SessionModel.DELETE_SessionHeaders,
    response: { 200: 'SessionDelete', 400: SessionModel.DELETE_SessionResponse400 },
    detail: {
      tags: ['session'],
      description: 'Deletes the current session.',
      operationId: 'DELETE_Session',
    },
  })
