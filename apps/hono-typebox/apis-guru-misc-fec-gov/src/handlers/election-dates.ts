import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const electionDatesHandler = new Hono().get(
  '/election-dates/',
  tbValidator(
    'query',
    Type.Object({
      max_update_date: Type.Optional(Type.String({ format: 'date' })),
      sort_nulls_last: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      sort_hide_null: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      max_primary_general_date: Type.Optional(Type.String({ format: 'date' })),
      min_update_date: Type.Optional(Type.String({ format: 'date' })),
      max_create_date: Type.Optional(Type.String({ format: 'date' })),
      per_page: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      min_election_date: Type.Optional(Type.String({ format: 'date' })),
      election_party: Type.Optional(Type.Array(Type.String())),
      election_type_id: Type.Optional(Type.Array(Type.String())),
      page: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      min_create_date: Type.Optional(Type.String({ format: 'date' })),
      min_primary_general_date: Type.Optional(Type.String({ format: 'date' })),
      election_year: Type.Optional(Type.Array(Type.String())),
      api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
      election_district: Type.Optional(Type.Array(Type.String())),
      office_sought: Type.Optional(
        Type.Array(Type.Union([Type.Literal('H'), Type.Literal('S'), Type.Literal('P')])),
      ),
      sort_null_only: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      max_election_date: Type.Optional(Type.String({ format: 'date' })),
      sort: Type.Optional(Type.String({ default: '-election_date' })),
      election_state: Type.Optional(Type.Array(Type.String())),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
