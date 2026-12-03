import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCalculateNumberSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateCosineHandler = new Hono().post(
  '/CalculateCosine',
  describeRoute({
    description: 'Calculate the cosine value of an angle',
    operationId: 'CalculateCosine',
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
    summary: 'Math - Calculate Cosine',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCalculateNumberSchema)),
  (c) => { throw new Error('Not implemented') },
)
