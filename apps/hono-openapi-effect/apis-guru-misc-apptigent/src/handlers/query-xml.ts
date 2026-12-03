import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputDataQuerySchema, OutputStringSchema } from '../components'

export const queryXmlHandler = new Hono().post(
  '/QueryXML',
  describeRoute({
    description: 'Query an XML string using an XPath expression',
    operationId: 'QueryXml',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Data - Query XML',
    tags: ['Data'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputDataQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
