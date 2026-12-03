import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputConvertWeightSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertWeightHandler = new Hono().post(
  '/ConvertWeight',
  describeRoute({
    description: 'Convert value from one weight measurement to another',
    operationId: 'ConvertWeight',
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
    summary: 'Math - Convert weight',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputConvertWeightSchema)),
  (c) => { throw new Error('Not implemented') },
)
