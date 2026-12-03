import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const bankStatementsPlusHandler = new Hono().get(
  '/BankStatementsPlus/statements',
  tbValidator(
    'query',
    Type.Object({
      BankAccountID: Type.String({ format: 'uuid' }),
      FromDate: Type.String({ examples: ['2020-07-01'] }),
      ToDate: Type.String({ examples: ['2021-06-30'] }),
      SummaryOnly: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
