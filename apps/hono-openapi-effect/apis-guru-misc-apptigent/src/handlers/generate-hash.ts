import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputGenerateHashSchema, OutputStringSchema } from '../components'

export const generateHashHandler = new Hono().post(
  '/GenerateHash',
  describeRoute({
    description: 'Generate a hash value from a string',
    operationId: 'GenerateHash',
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
    summary: 'Text - Generate hash',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputGenerateHashSchema)),
  (c) => { throw new Error('Not implemented') },
)
