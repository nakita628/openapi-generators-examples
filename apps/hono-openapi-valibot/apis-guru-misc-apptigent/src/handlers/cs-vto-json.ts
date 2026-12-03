import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCsvConversionJSONSchema, OutputStringSchema } from '../components'

export const csVtoJsonHandler = new Hono().post(
  '/CSVtoJSON',
  describeRoute({
    description: 'Convert a CSV string to a JSON array',
    operationId: 'CsvToJson',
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
    summary: 'Data - CSV to JSON',
    tags: ['Data'],
  }),
  validator('json', InputCsvConversionJSONSchema),
  (c) => { throw new Error('Not implemented') },
)
