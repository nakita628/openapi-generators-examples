import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIsSchema } from '../components'

export const providerJsonHandler = new Hono().get(
  '/:provider.json',
  describeRoute({
    description:
      'List all APIs in the directory for a particular providerName\nReturns links to the individual API entry for each API.\n',
    operationId: 'getProvider',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(APIsSchema) } },
        description: 'OK',
      },
    },
    summary: 'List all APIs for a particular provider',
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
