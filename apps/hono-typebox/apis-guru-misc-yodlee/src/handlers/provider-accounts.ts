import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ProviderAccountPreferencesRequestSchema,
  ProviderAccountRequestSchema,
} from '../components'

export const providerAccountsHandler = new Hono()
  .get(
    '/providerAccounts',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        providerIds: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts',
    tbValidator('query', Type.Object({ providerAccountIds: Type.String() })),
    tbValidator('json', ProviderAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/profile',
    tbValidator('query', Type.Object({ providerAccountId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providerAccounts/:providerAccountId',
    tbValidator(
      'param',
      Type.Object({
        providerAccountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        requestId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providerAccounts/:providerAccountId',
    tbValidator(
      'param',
      Type.Object({
        providerAccountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/providerAccounts/:providerAccountId/preferences',
    tbValidator(
      'param',
      Type.Object({
        providerAccountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ProviderAccountPreferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
