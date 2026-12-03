import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const transactionHandler = new Hono()
  .get('/transaction', (c) => { throw new Error('Not implemented') })
  .post(
    '/transaction',
    tbValidator(
      'form',
      Type.Object({
        active: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        dateClosed: Type.Optional(Type.String({ format: 'date-time' })),
        dateCreated: Type.Optional(Type.String({ format: 'date-time' })),
        licenseeNumber: Type.Optional(Type.String()),
        number: Type.Optional(
          Type.String({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Transaction',
          }),
        ),
        paymentMethod: Type.Optional(Type.String()),
        source: Type.Literal('SHOP', { description: 'AUTO Transaction for internal use only' }),
        status: Type.Union([
          Type.Literal('CANCELLED'),
          Type.Literal('CLOSED'),
          Type.Literal('PENDING'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction/:transactionNumber',
    tbValidator('param', Type.Object({ transactionNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction/:transactionNumber',
    tbValidator('param', Type.Object({ transactionNumber: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dateClosed: Type.Optional(Type.String({ format: 'date-time' })),
        dateCreated: Type.Optional(Type.String({ format: 'date-time' })),
        number: Type.Optional(
          Type.String({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Transaction',
          }),
        ),
        paymentMethod: Type.Optional(Type.String()),
        source: Type.Optional(
          Type.Literal('SHOP', { description: 'AUTO Transaction for internal use only' }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('CANCELLED'), Type.Literal('CLOSED'), Type.Literal('PENDING')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
