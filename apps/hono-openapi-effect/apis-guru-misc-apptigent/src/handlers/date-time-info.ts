import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputDateTimeInfoSchema, OutputDateInfoSchema, OutputStringSchema } from '../components'

export const dateTimeInfoHandler = new Hono().post(
  '/DateTimeInfo',
  describeRoute({
    description:
      'Retrieve useful date and time information, such as day of year, total seconds and ticks',
    operationId: 'DateTimeInfo',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputDateInfoSchema)) },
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
    summary: 'DateTime - Get date and time information',
    tags: ['DateTime'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputDateTimeInfoSchema)),
  (c) => { throw new Error('Not implemented') },
)
