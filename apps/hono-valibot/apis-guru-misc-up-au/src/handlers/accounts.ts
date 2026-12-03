import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'filter[accountType]': AccountTypeEnumSchema,
          'filter[ownershipType]': OwnershipTypeEnumSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/transactions',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'filter[status]': TransactionStatusEnumSchema,
          'filter[since]': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'filter[until]': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'filter[category]': v.string(),
          'filter[tag]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
