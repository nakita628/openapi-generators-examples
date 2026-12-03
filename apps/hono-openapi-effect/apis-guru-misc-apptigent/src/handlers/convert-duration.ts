import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputConvertDurationSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertDurationHandler = new Hono().post(
  '/ConvertDuration',
  describeRoute({
    description: 'Convert value from one duration measurement to another',
    operationId: 'ConvertDuration',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputNumberSchema)) },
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
    summary: 'Math - Convert duration',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputConvertDurationSchema)),
  (c) => { throw new Error('Not implemented') },
)
