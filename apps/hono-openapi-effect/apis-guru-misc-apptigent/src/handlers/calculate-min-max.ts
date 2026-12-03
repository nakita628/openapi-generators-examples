import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCalculateMinMaxSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateMinMaxHandler = new Hono().post(
  '/CalculateMinMax',
  describeRoute({
    description: 'Calculate the minimum or maximum value in a sequence of numbers',
    operationId: 'CalculateMinMax',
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
    summary: 'Math - Calculate minimum or maximum',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCalculateMinMaxSchema)),
  (c) => { throw new Error('Not implemented') },
)
