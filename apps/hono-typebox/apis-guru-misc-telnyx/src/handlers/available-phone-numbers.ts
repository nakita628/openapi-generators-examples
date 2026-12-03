import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const availablePhoneNumbersHandler = new Hono().get(
  '/available_phone_numbers',
  tbValidator(
    'query',
    Type.Object({
      'filter[phone_number][starts_with]': Type.Optional(Type.String()),
      'filter[phone_number][ends_with]': Type.Optional(Type.String()),
      'filter[phone_number][contains]': Type.Optional(Type.String()),
      'filter[locality]': Type.Optional(Type.String()),
      'filter[administrative_area]': Type.Optional(Type.String({ examples: ['IL'] })),
      'filter[country_code]': Type.Optional(Type.String({ examples: ['US'] })),
      'filter[national_destination_code]': Type.Optional(Type.String()),
      'filter[rate_center]': Type.Optional(Type.String({ examples: ['CHICAGO HEIGHTS'] })),
      'filter[number_type]': Type.Optional(
        Type.Union(
          [
            Type.Literal('toll-free'),
            Type.Literal('national'),
            Type.Literal('mobile'),
            Type.Literal('local'),
          ],
          { examples: ['local'] },
        ),
      ),
      'filter[features]': Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('sms'),
            Type.Literal('mms'),
            Type.Literal('voice'),
            Type.Literal('fax'),
            Type.Literal('emergency'),
          ]),
          { examples: ['voice,sms'] },
        ),
      ),
      'filter[limit]': Type.Optional(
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
      'filter[best_effort]': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'filter[quickship]': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'filter[reservable]': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'filter[exclude_held_numbers]': Type.Optional(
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
