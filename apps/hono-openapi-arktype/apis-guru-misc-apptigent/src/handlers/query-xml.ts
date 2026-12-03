import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputDataQuerySchema, OutputStringSchema } from '../components'

export const queryXmlHandler = new Hono().post(
  '/QueryXML',
  describeRoute({
    description: 'Query an XML string using an XPath expression',
    operationId: 'QueryXml',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Data - Query XML',
    tags: ['Data'],
  }),
  validator('json', InputDataQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
