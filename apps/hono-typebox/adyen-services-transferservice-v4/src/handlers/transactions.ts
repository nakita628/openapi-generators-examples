import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    tbValidator(
      'query',
      Type.Object({
        balancePlatform: Type.Optional(Type.String()),
        paymentInstrumentId: Type.Optional(Type.String()),
        accountHolderId: Type.Optional(Type.String()),
        balanceAccountId: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        createdSince: Type.String({ format: 'date-time' }),
        createdUntil: Type.String({ format: 'date-time' }),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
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
  .get('/transactions/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
