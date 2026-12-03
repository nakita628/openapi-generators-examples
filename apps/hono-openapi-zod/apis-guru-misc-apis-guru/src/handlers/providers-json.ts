import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const providersJsonHandler = new Hono().get(
  '/providers.json',
  describeRoute({
    description: 'List all the providers in the directory\n',
    operationId: 'getProviders',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ data: z.array(z.string().min(1)).min(1).exactOptional() })),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List all providers',
    tags: ['APIs'],
  }),
  (c) => { throw new Error('Not implemented') },
)
