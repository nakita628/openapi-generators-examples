import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputJsonConversionCSVSchema, OutputStringSchema } from '../components'

export const jsoNtoCsvHandler = new Hono().post(
  '/JSONtoCSV',
  describeRoute({
    description: 'Convert a JSON array to CSV string',
    operationId: 'JsonToCsv',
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
    summary: 'Data - JSON to CSV',
    tags: ['Data'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputJsonConversionCSVSchema)),
  (c) => { throw new Error('Not implemented') },
)
