import { Elysia } from 'elysia'
import { InputDataQuerySchema, OutputStringSchema } from '../../components/schemas'
import { QueryxmlModel } from './model'

export const queryxml = new Elysia()
  .model({ InputDataQuery: InputDataQuerySchema, OutputString: OutputStringSchema })
  .post('/QueryXML', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputDataQuery',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Data'],
      summary: 'Data - Query XML',
      description: 'Query an XML string using an XPath expression',
      operationId: 'QueryXml',
    },
  })
