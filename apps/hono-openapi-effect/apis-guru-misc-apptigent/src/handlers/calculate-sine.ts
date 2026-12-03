import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCalculateNumberSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateSineHandler = new Hono().post(
  '/CalculateSine',
  describeRoute({
    description: 'Calculate the sine value of an angle',
    operationId: 'CalculateSine',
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
    summary: 'Math - Calculate Sine',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCalculateNumberSchema)),
  (c) => { throw new Error('Not implemented') },
)
