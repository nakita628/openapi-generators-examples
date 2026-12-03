import { Elysia } from 'elysia'
import { InputDataQuerySchema, OutputStringSchema } from '../../components/schemas'
import { QueryjsonModel } from './model'

export const queryjson = new Elysia()
  .model({ InputDataQuery: InputDataQuerySchema, OutputString: OutputStringSchema })
  .post('/QueryJSON', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputDataQuery',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Data'],
      summary: 'Data - Query JSON',
      description: 'Query a JSON object using a JSONPath expression',
      operationId: 'QueryJson',
    },
  })
