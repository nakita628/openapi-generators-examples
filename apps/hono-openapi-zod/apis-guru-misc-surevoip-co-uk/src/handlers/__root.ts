import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ status: z.literal('OK').exactOptional() })),
          },
          'text/xml': {
            schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
          },
        },
        description: 'Return Status OK and/or resource list',
      },
    },
    summary: 'List global resources',
    tags: ['global'],
  }),
  validator(
    'query',
    z.object({
      hypermedia: z.enum(['yes', 'no']).default('yes').exactOptional(),
      'content-type': z
        .enum(['application/json', 'text/html', 'text/xml', 'application/xml'])
        .default('application/json')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
