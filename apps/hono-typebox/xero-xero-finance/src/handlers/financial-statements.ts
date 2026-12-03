import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const financialStatementsHandler = new Hono()
  .get(
    '/FinancialStatements/BalanceSheet',
    tbValidator('query', Type.Object({ balanceDate: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/Cashflow',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/ProfitAndLoss',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/TrialBalance',
    tbValidator('query', Type.Object({ endDate: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/revenue',
    tbValidator(
      'query',
      Type.Object({
        contactIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          }),
        ),
        includeManualJournals: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/expense',
    tbValidator(
      'query',
      Type.Object({
        contactIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          }),
        ),
        includeManualJournals: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
