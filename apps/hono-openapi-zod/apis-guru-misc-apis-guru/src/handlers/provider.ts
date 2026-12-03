import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  describeRoute({
    description: 'List all serviceNames in the directory for a particular providerName\n',
    operationId: 'getServices',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ data: z.array(z.string().min(0)).min(1).exactOptional() })),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List all serviceNames for a particular provider',
    tags: ['APIs'],
  }),
  validator(
    'param',
    z.object({
      provider: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['apis.guru'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
