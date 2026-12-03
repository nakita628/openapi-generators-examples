import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash',
    sValidator('param', z.object({ script_hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash/json',
    sValidator('param', z.object({ script_hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash/cbor',
    sValidator('param', z.object({ script_hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash/redeemers',
    sValidator('param', z.object({ script_hash: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:script_hash/utxos',
    sValidator('param', z.object({ script_hash: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/datum/:datum_hash',
    sValidator('param', z.object({ datum_hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/datum/:datum_hash/cbor',
    sValidator('param', z.object({ datum_hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
