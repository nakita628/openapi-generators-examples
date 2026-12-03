import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userAccounts/:userAccountId',
    tbValidator('param', Type.Object({ userAccountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userAccounts/:userAccountId',
    tbValidator('param', Type.Object({ userAccountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.String(),
        email: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        customData: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userAccounts/:userAccountId',
    tbValidator('param', Type.Object({ userAccountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userAccounts/:userAccountId',
    tbValidator('param', Type.Object({ userAccountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.String(),
        email: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        customData: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
