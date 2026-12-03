import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApiErrorSchema, WhoIsResponseSchema } from '../components'

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  describeRoute({
    operationId: 'resolveWhoIsEntry',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(WhoIsResponseSchema) },
          'application/xml': { schema: resolver(WhoIsResponseSchema) },
        },
        description: 'OK',
      },
      '202': { description: 'Accepted' },
      '401': {
        content: {
          'application/json': { schema: resolver(ApiErrorSchema) },
          'application/xml': { schema: resolver(ApiErrorSchema) },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(ApiErrorSchema) },
          'application/xml': { schema: resolver(ApiErrorSchema) },
        },
        description: 'Forbidden',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(ApiErrorSchema) },
          'application/xml': { schema: resolver(ApiErrorSchema) },
        },
        description: 'Not Found',
      },
      '405': {
        content: {
          'application/json': { schema: resolver(ApiErrorSchema) },
          'application/xml': { schema: resolver(ApiErrorSchema) },
        },
        description: 'Method not allowed',
      },
      '406': {
        content: {
          'application/json': { schema: resolver(ApiErrorSchema) },
          'application/xml': { schema: resolver(ApiErrorSchema) },
        },
        description: 'Not Acceptable',
      },
      '415': {
        content: {
          'application/json': { schema: resolver(ApiErrorSchema) },
          'application/xml': { schema: resolver(ApiErrorSchema) },
        },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(ApiErrorSchema) },
          'application/xml': { schema: resolver(ApiErrorSchema) },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'Resolve owner of id4n',
    tags: ['Public Services', 'WhoIs'],
  }),
  validator('param', v.object({ id4n: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
