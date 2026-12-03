import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiErrorSchema } from '../components'

export const goHandler = new Hono().get(
  '/go/:guid',
  describeRoute({
    description: 'Forwarding to the designated route defined in the routing,',
    operationId: 'go',
    responses: {
      '200': { description: 'OK' },
      '202': { description: 'Accepted' },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Forbidden',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Not Found',
      },
      '405': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Method not allowed',
      },
      '406': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Not Acceptable',
      },
      '415': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'Forward',
    tags: ['Public Services'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
