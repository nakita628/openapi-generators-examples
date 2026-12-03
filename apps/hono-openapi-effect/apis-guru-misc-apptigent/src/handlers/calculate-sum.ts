import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCalculateSeriesSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateSumHandler = new Hono().post(
  '/CalculateSum',
  describeRoute({
    description: 'Calculate the sum of two or more numbers',
    operationId: 'CalculateSum',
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
    summary: 'Math - Calculate sum',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCalculateSeriesSchema)),
  (c) => { throw new Error('Not implemented') },
)
