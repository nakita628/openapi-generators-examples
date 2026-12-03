import { Elysia } from 'elysia'
import { ErrorSchema, InfoSchema } from '../../components/schemas'
import { InfoModel } from './model'

export const info = new Elysia()
  .model({ Error: ErrorSchema, Info: InfoSchema })
  .get('/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Info', default: 'Error' },
    detail: {
      tags: ['Information'],
      summary: 'Return API, hardware and OS information',
      description: 'Return API, hardware and OS information',
      operationId: 'getInfo',
    },
  })
