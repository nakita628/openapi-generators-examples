import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputConvertDistanceSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertDistanceHandler = new Hono().post(
  '/ConvertDistance',
  describeRoute({
    description: 'Convert value from one distance measurement to another',
    operationId: 'ConvertDistance',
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
    summary: 'Math - Convert distance',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputConvertDistanceSchema)),
  (c) => { throw new Error('Not implemented') },
)
