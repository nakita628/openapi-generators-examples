import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelSchema, LinkCollectionSchema } from '../components'

export const templatesHandler = new Hono().get(
  '/Templates',
  describeRoute({
    description: 'Returns a collection of links to all the available data object templates',
    operationId: 'GetTemplates',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
        description: 'The link collection object.',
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
    summary: 'Get a list of all available data object tempaltes',
    tags: ['Templates'],
  }),
  validator(
    'header',
    z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
