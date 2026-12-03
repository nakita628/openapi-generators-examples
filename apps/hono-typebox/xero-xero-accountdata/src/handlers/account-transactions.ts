import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const accountTransactionsHandler = new Hono().get(
  '/account-transactions',
  tbValidator(
    'query',
    Type.Object({
      accountingBasis: Type.Optional(Type.Union([Type.Literal('ACCRUAL'), Type.Literal('CASH')])),
      startDate: Type.Optional(Type.String({ format: 'date' })),
      endDate: Type.Optional(Type.String({ format: 'date' })),
      accountIds: Type.Optional(
        Type.Array(Type.String({ format: 'uuid' }), { minItems: 1, maxItems: 20 }),
      ),
      class: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('ASSET'),
            Type.Literal('LIABILITY'),
            Type.Literal('EQUITY'),
            Type.Literal('REVENUE'),
            Type.Literal('EXPENSE'),
          ]),
        ),
      ),
      type: Type.Optional(Type.Array(Type.String())),
      systemAccountCodes: Type.Optional(Type.Array(Type.String())),
      include: Type.Optional(Type.Array(Type.Literal('trackingCategories'))),
      maxJournalNumber: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      token: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String({ format: 'uuid' }) })),
  (c) => { throw new Error('Not implemented') },
)
