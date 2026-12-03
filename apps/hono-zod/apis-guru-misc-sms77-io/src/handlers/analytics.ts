import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const analyticsHandler = new Hono().get(
  '/analytics',
  sValidator(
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
