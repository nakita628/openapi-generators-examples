import { Elysia } from 'elysia'
import {
  BunqIdSchema,
  ErrorSchema,
  ServerErrorSchema,
  ServerErrorCreateSchema,
} from '../../components/schemas'
import { ServerErrorModel } from './model'

export const serverError = new Elysia()
  .model({
    BunqId: BunqIdSchema,
    Error: ErrorSchema,
    ServerError: ServerErrorSchema,
    ServerErrorCreate: ServerErrorCreateSchema,
  })
  .post('/server-error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ServerErrorModel.CREATE_ServerErrorHeaders,
    body: 'ServerError',
    response: { 200: 'ServerErrorCreate', 400: ServerErrorModel.CREATE_ServerErrorResponse400 },
    detail: {
      tags: ['server-error'],
      description: 'An endpoint that will always throw an error.',
      operationId: 'CREATE_ServerError',
    },
  })
