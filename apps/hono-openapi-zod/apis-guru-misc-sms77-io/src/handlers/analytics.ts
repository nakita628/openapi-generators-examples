import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const analyticsHandler = new Hono().get(
  '/analytics',
  describeRoute({
    operationId: 'Analytics',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                date: z.string().exactOptional(),
                direct: z.int().exactOptional(),
                economy: z.int().exactOptional(),
                hlr: z.int().exactOptional(),
                inbound: z.int().exactOptional(),
                mnp: z.int().exactOptional(),
                usage_eur: z.float32().exactOptional(),
                voice: z.int().exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['analytics'],
  }),
  validator(
    'query',
    z.object({
      start: z.string().exactOptional(),
      end: z.string().exactOptional(),
      label: z.string().exactOptional(),
      subaccounts: z.string().exactOptional(),
      group_by: z.enum(['date', 'label', 'subaccount', 'country']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
