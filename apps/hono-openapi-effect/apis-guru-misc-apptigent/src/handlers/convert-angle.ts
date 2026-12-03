import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputConvertAngleSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertAngleHandler = new Hono().post(
  '/ConvertAngle',
  describeRoute({
    description: 'Convert value from one angle measurement to another',
    operationId: 'ConvertAngle',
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
    summary: 'Math - Convert angle',
    tags: ['Math'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputConvertAngleSchema)),
  (c) => { throw new Error('Not implemented') },
)
