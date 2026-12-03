import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ProviderAccountPreferencesRequestSchema,
  ProviderAccountRequestSchema,
} from '../components'

export const providerAccountsHandler = new Hono()
  .get(
    '/providerAccounts',
    sValidator(
      'query',
      z.object({ include: z.string().exactOptional(), providerIds: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts',
    sValidator('query', z.object({ providerAccountIds: z.string() })),
    sValidator('json', ProviderAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/profile',
    sValidator('query', z.object({ providerAccountId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/:providerAccountId',
    sValidator('param', z.object({ providerAccountId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({ include: z.string().exactOptional(), requestId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providerAccounts/:providerAccountId',
    sValidator('param', z.object({ providerAccountId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts/:providerAccountId/preferences',
    sValidator('param', z.object({ providerAccountId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ProviderAccountPreferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
