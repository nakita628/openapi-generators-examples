import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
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
    '/transactions/:transactionId',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator('query', Type.Object({ customData: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
