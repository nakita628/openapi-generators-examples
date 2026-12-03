import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputXmlConversionJSONSchema, OutputStringSchema } from '../components'

export const xmLtoJsonHandler = new Hono().post(
  '/XMLtoJSON',
  describeRoute({
    description: 'Convert an XML string to a JSON object',
    operationId: 'XmlToJson',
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
    summary: 'Data - XML to JSON',
    tags: ['Data'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputXmlConversionJSONSchema)),
  (c) => { throw new Error('Not implemented') },
)
