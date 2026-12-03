import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputDateTimeInfoSchema, OutputDateInfoSchema, OutputStringSchema } from '../components'

export const dateTimeInfoHandler = new Hono().post(
  '/DateTimeInfo',
  describeRoute({
    description:
      'Retrieve useful date and time information, such as day of year, total seconds and ticks',
    operationId: 'DateTimeInfo',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputDateInfoSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'DateTime - Get date and time information',
    tags: ['DateTime'],
  }),
  validator('json', InputDateTimeInfoSchema),
  (c) => { throw new Error('Not implemented') },
)
