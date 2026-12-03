import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputJsonConversionHTMLSchema, OutputStringSchema } from '../components'

export const jsoNtoHtmlHandler = new Hono().post(
  '/JSONtoHTML',
  describeRoute({
    description: 'Convert a JSON array to an HTML table',
    operationId: 'JsonToHtml',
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
    summary: 'Data - JSON to HTML Table',
    tags: ['Data'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputJsonConversionHTMLSchema)),
  (c) => { throw new Error('Not implemented') },
)
