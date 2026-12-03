import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputDateTimeFormatSchema, OutputStringSchema } from '../components'

export const formatDateTimeHandler = new Hono().post(
  '/FormatDateTime',
  describeRoute({
    description: 'Create a date/time string in a specific format',
    operationId: 'FormatDateTime',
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
    summary: 'DateTime - Format date and time',
    tags: ['DateTime'],
  }),
  validator('json', InputDateTimeFormatSchema),
  (c) => { throw new Error('Not implemented') },
)
