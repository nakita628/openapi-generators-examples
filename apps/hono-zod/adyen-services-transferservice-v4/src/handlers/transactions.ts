import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      z.object({
        balancePlatform: z.string().exactOptional(),
        paymentInstrumentId: z.string().exactOptional(),
        accountHolderId: z.string().exactOptional(),
        balanceAccountId: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        createdSince: z.iso.datetime({ offset: true }),
        createdUntil: z.iso.datetime({ offset: true }),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
