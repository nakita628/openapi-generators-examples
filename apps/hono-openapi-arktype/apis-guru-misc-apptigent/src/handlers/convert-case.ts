import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCaseConversionSchema, OutputStringSchema } from '../components'

export const convertCaseHandler = new Hono().post(
  '/ConvertCase',
  describeRoute({
    description: 'Convert string to upper, lower or title case',
    operationId: 'ConvertCase',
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
    summary: 'Text - Convert case',
    tags: ['Text'],
  }),
  validator('json', InputCaseConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
