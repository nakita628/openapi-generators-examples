import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ProviderAccountPreferencesRequestSchema,
  ProviderAccountRequestSchema,
} from '../components'

export const providerAccountsHandler = new Hono()
  .get(
    '/providerAccounts',
    sValidator('query', type({ 'include?': 'string', 'providerIds?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts',
    sValidator('query', type({ providerAccountIds: 'string' })),
    sValidator('json', ProviderAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/profile',
    sValidator('query', type({ 'providerAccountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/:providerAccountId',
    sValidator(
      'param',
      type({
        providerAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ 'include?': 'string', 'requestId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providerAccounts/:providerAccountId',
    sValidator(
      'param',
      type({
        providerAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts/:providerAccountId/preferences',
    sValidator(
      'param',
      type({
        providerAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', ProviderAccountPreferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
