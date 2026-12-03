import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const invoicingHandler = new Hono().get(
  '/invoicing',
  sValidator(
    'query',
    z.object({
      min_date: z.iso.date().exactOptional(),
      max_date: z.iso.date().exactOptional(),
      users_synced: z.string().exactOptional(),
      users_bank: z.string().exactOptional(),
      users_bill: z.string().exactOptional(),
      accounts_synced: z.string().exactOptional(),
      subscriptions_synced: z.string().exactOptional(),
      connections_synced: z.string().exactOptional(),
      connections_account: z.string().exactOptional(),
      transfers_synced: z.string().exactOptional(),
      payments_synced: z.string().exactOptional(),
      all: z.string().exactOptional(),
      detail: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
