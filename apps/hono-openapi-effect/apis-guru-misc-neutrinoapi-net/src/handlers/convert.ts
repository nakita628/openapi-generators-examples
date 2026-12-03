import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { APIErrorSchema, ConvertResponseSchema } from '../components'

export const convertHandler = new Hono().get(
  '/convert',
  describeRoute({
    deprecated: false,
    description: 'A currency and unit conversion tool',
    operationId: 'Convert',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConvertResponseSchema)),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Convert',
    tags: ['E-commerce'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'from-value': Schema.String,
        'from-type': Schema.String,
        'to-type': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
