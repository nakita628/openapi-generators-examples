import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCalculateNumbersSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateAdditionHandler = new Hono().post(
  '/CalculateAddition',
  describeRoute({
    description: 'Calculate the sum of two numbers',
    operationId: 'CalculateAddition',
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
    summary: 'Math - Calculate Addition',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCalculateNumbersSchema)),
  (c) => { throw new Error('Not implemented') },
)
