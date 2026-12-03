import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputConvertAreaSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertAreaHandler = new Hono().post(
  '/ConvertArea',
  describeRoute({
    description: 'Convert value from one area measurement to another',
    operationId: 'ConvertArea',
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
    summary: 'Math - Convert area',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputConvertAreaSchema)),
  (c) => { throw new Error('Not implemented') },
)
