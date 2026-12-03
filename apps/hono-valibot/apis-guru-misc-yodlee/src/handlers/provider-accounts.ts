import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ProviderAccountPreferencesRequestSchema,
  ProviderAccountRequestSchema,
} from '../components'

export const providerAccountsHandler = new Hono()
  .get(
    '/providerAccounts',
    sValidator('query', v.partial(v.object({ include: v.string(), providerIds: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts',
    sValidator('query', v.object({ providerAccountIds: v.string() })),
    sValidator('json', ProviderAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/profile',
    sValidator('query', v.partial(v.object({ providerAccountId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/:providerAccountId',
    sValidator(
      'param',
      v.object({
        providerAccountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string(), requestId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providerAccounts/:providerAccountId',
    sValidator(
      'param',
      v.object({
        providerAccountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts/:providerAccountId/preferences',
    sValidator(
      'param',
      v.object({
        providerAccountId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ProviderAccountPreferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
