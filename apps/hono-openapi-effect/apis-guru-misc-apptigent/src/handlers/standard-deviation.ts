import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCalculateSeriesSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const standardDeviationHandler = new Hono().post(
  '/StandardDeviation',
  describeRoute({
    description: 'Calculate the standard deviation of two or more numbers',
    operationId: 'StandardDeviation',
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
    summary: 'Math - Calculate standard deviation',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCalculateSeriesSchema)),
  (c) => { throw new Error('Not implemented') },
)
