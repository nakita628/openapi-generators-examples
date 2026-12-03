import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const derivedHandler = new Hono()
  .get(
    '/derived/holdingSummary',
    tbValidator(
      'query',
      Type.Object({
        accountIds: Type.Optional(Type.String()),
        classificationType: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/derived/networth',
    tbValidator(
      'query',
      Type.Object({
        accountIds: Type.Optional(Type.String()),
        container: Type.Optional(Type.String()),
        fromDate: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        interval: Type.Optional(Type.String()),
        skip: Type.Optional(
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
        toDate: Type.Optional(Type.String()),
        top: Type.Optional(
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
    '/derived/transactionSummary',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(Type.String()),
        categoryId: Type.Optional(Type.String()),
        categoryType: Type.Optional(Type.String()),
        fromDate: Type.Optional(Type.String()),
        groupBy: Type.String(),
        include: Type.Optional(Type.String()),
        includeUserCategory: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        interval: Type.Optional(Type.String()),
        toDate: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
