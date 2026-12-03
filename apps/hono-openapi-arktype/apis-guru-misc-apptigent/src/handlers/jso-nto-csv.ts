import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputJsonConversionCSVSchema, OutputStringSchema } from '../components'

export const jsoNtoCsvHandler = new Hono().post(
  '/JSONtoCSV',
  describeRoute({
    description: 'Convert a JSON array to CSV string',
    operationId: 'JsonToCsv',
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
    summary: 'Data - JSON to CSV',
    tags: ['Data'],
  }),
  validator('json', InputJsonConversionCSVSchema),
  (c) => { throw new Error('Not implemented') },
)
