import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputJsonConversionXMLSchema, OutputStringSchema } from '../components'

export const jsoNtoXmlHandler = new Hono().post(
  '/JSONtoXML',
  describeRoute({
    description: 'Convert a JSON object to an XML string',
    operationId: 'JsonToXml',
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
    summary: 'Data - JSON to XML',
    tags: ['Data'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputJsonConversionXMLSchema)),
  (c) => { throw new Error('Not implemented') },
)
