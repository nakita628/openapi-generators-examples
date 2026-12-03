import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema, QuerySchema } from '../components'

export const queryHandler = new Hono().post(
  '/Query',
  describeRoute({
    description: 'Get the results for the specified query',
    operationId: 'GetQueryResponse',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.file()) } },
        description: 'The result of the query execution',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Not Found',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Internal Server Error',
      },
    },
    summary: 'Get the query result',
    tags: ['Query'],
  }),
  validator(
    'header',
    v.object({
      authorization: v.optional(v.string(), 'Auto'),
      'api-version': v.optional(v.string(), 'default'),
    }),
  ),
  validator('json', QuerySchema),
  (c) => { throw new Error('Not implemented') },
)
