import { Elysia } from 'elysia'
import { ConnectionRequestSchema, SuccessResponseSchema } from '../../components/schemas'
import { ConnModel } from './model'

export const conn = new Elysia()
  .model({ ConnectionRequest: ConnectionRequestSchema, SuccessResponse: SuccessResponseSchema })
  .post('/conn/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['Connection'],
      summary: 'Remove Connection',
      description: 'Remove a specific user connection',
      operationId: 'postConnRemove',
    },
  })
  .post('/conn/kick', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['Connection'],
      summary: 'Kick Connection',
      description: 'Kick/disconnect a specific user connection',
      operationId: 'postConnKick',
    },
  })
