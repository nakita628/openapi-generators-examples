import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UsAutocompletionsWritableSchema } from '../components'

export const usAutocompletionsHandler = new Hono().post(
  '/us_autocompletions',
  tbValidator(
    'query',
    Type.Object({
      case: Type.Optional(
        Type.Union([Type.Literal('upper'), Type.Literal('proper')], { default: 'upper' }),
      ),
      valid_addresses: Type.Optional(
        Type.Union([Type.Literal(true), Type.Literal(false)], { default: false }),
      ),
    }),
  ),
  tbValidator('json', UsAutocompletionsWritableSchema),
  tbValidator(
    'form',
    Type.Object({
      address_prefix: Type.String({
        description: 'Only accepts numbers and street names in an alphanumeric format.\n',
      }),
      city: Type.Optional(
        Type.String({
          description:
            'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        }),
      ),
      state: Type.Optional(
        Type.String({
          description:
            'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        }),
      ),
      zip_code: Type.Optional(
        Type.String({
          description:
            'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
        }),
      ),
      geo_ip_sort: Type.Optional(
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
  (c) => { throw new Error('Not implemented') },
)
