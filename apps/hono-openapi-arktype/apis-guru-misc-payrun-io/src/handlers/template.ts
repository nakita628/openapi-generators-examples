import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorModelSchema } from '../components'

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  describeRoute({
    description: 'Returns a template instance of the specified data type',
    operationId: 'GetTemplateModel',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('File')) } },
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
  validator('param', type({ DtoDataType: 'string' })),
  validator('header', type({ authorization: 'string', 'api-version': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
