import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema } from '../components'

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  describeRoute({
    description: 'Returns a template instance of the specified data type',
    operationId: 'GetTemplateModel',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.file()) } },
        description: 'The data type template',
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
    summary: 'Get the object template',
    tags: ['Templates'],
  }),
  validator('param', v.object({ DtoDataType: v.string() })),
  validator(
    'header',
    v.object({
      authorization: v.optional(v.string(), 'Auto'),
      'api-version': v.optional(v.string(), 'default'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
