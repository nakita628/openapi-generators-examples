import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const systemHandler = new Hono()
  .put(
    '/system/gc',
    sValidator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/reconcile/summaries',
    sValidator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
