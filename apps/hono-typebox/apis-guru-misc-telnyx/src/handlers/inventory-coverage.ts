import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const inventoryCoverageHandler = new Hono().get(
  '/inventory_coverage',
  tbValidator(
    'query',
    Type.Object({
      'filter[npa]': Type.Optional(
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
      'filter[nxx]': Type.Optional(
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
      'filter[administrative_area]': Type.Optional(
        Type.String({ description: 'Filter by administrative area' }),
      ),
      'filter[number_type]': Type.Optional(
        Type.Union([Type.Literal('did'), Type.Literal('toll-free')], {
          description: 'Filter by number type',
        }),
      ),
      'filter[phone_number_type]': Type.Optional(
        Type.Union(
          [
            Type.Literal('local'),
            Type.Literal('toll_free'),
            Type.Literal('national'),
            Type.Literal('mobile'),
            Type.Literal('landline'),
            Type.Literal('shared_cost'),
          ],
          { description: 'Filter by phone number type' },
        ),
      ),
      'filter[country_code]': Type.Optional(
        Type.Union([Type.Literal('US'), Type.Literal('CA'), Type.Literal('GB')], {
          description: 'Filter by country. Defaults to US',
        }),
      ),
      'filter[count]': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      'filter[groupBy]': Type.Union(
        [
          Type.Literal('rate_center'),
          Type.Literal('locality'),
          Type.Literal('npa'),
          Type.Literal('national_destination_code'),
          Type.Literal('nxx'),
        ],
        { description: 'Filter to group results' },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
