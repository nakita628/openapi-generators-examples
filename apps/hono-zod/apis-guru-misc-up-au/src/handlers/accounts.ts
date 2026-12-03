import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountTypeEnumSchema,
  OwnershipTypeEnumSchema,
  TransactionStatusEnumSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      z.object({
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[accountType]': AccountTypeEnumSchema.exactOptional(),
        'filter[ownershipType]': OwnershipTypeEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/transactions',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[status]': TransactionStatusEnumSchema.exactOptional(),
        'filter[since]': z.iso.datetime({ offset: true }).exactOptional(),
        'filter[until]': z.iso.datetime({ offset: true }).exactOptional(),
        'filter[category]': z.string().exactOptional(),
        'filter[tag]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
