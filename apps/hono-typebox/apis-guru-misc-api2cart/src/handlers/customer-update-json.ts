import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const customerUpdateJsonHandler = new Hono().put(
  '/customer.update.json',
  tbValidator(
    'query',
    Type.Object({
      id: Type.String(),
      group_id: Type.Optional(Type.String()),
      group_ids: Type.Optional(Type.String()),
      first_name: Type.Optional(Type.String()),
      last_name: Type.Optional(Type.String()),
      news_letter_subscription: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      tags: Type.Optional(Type.String()),
      'address_book_id_{x}': Type.Optional(Type.String()),
      'address_book_first_name_{x}': Type.Optional(Type.String()),
      'address_book_last_name_{x}': Type.Optional(Type.String()),
      'address_book_company_{x}': Type.Optional(Type.String()),
      'address_book_phone_{x}': Type.Optional(Type.String()),
      'address_book_address1_{x}': Type.Optional(Type.String()),
      'address_book_address2_{x}': Type.Optional(Type.String()),
      'address_book_city_{x}': Type.Optional(Type.String()),
      'address_book_country_{x}': Type.Optional(Type.String()),
      'address_book_state_{x}': Type.Optional(Type.String()),
      'address_book_postcode_{x}': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
