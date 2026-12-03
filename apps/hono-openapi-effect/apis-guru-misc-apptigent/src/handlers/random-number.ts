import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputNumberRangeSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const randomNumberHandler = new Hono().post(
  '/RandomNumber',
  describeRoute({
    description: 'Generate a random number within a specified range',
    operationId: 'RandomNumber',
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
    summary: 'Math - Random number',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputNumberRangeSchema)),
  (c) => { throw new Error('Not implemented') },
)
