import { Elysia } from 'elysia'
import { ErrorSchema, ReadySchema } from '../../components/schemas'
import { ReadyModel } from './model'

export const ready = new Elysia()
  .model({ Error: ErrorSchema, Ready: ReadySchema })
  .get('/ready', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReadyModel.GetReadyHeaders,
    response: { 200: 'Ready', default: 'Error' },
    detail: {
      tags: ['Ready'],
      summary: 'Get the readiness of an instance at startup',
      operationId: 'GetReady',
    },
  })
