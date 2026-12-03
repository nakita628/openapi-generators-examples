import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputDateTimeConversionSchema, OutputStringSchema } from '../components'

export const worldTimeHandler = new Hono().post(
  '/WorldTime',
  describeRoute({
    description: 'Convert date and time from one time zone to another',
    operationId: 'WorldTime',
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
    summary: 'DateTime - Get world time',
    tags: ['DateTime'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputDateTimeConversionSchema)),
  (c) => { throw new Error('Not implemented') },
)
