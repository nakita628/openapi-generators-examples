import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputGenerateUniqueIDSchema, OutputStringSchema } from '../components'

export const generateGuidHandler = new Hono().post(
  '/GenerateGuid',
  describeRoute({
    description: 'Generate a globally unique identifier',
    operationId: 'GenerateGuid',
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
    summary: 'Text - Generate GUID',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputGenerateUniqueIDSchema)),
  (c) => { throw new Error('Not implemented') },
)
