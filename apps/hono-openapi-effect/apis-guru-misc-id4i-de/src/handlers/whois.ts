import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiErrorSchema, WhoIsResponseSchema } from '../components'

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  describeRoute({
    operationId: 'resolveWhoIsEntry',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(WhoIsResponseSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(WhoIsResponseSchema)) },
        },
        description: 'OK',
      },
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
    summary: 'Resolve owner of id4n',
    tags: ['Public Services', 'WhoIs'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
