import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const reportsHandler = new Hono().get(
  '/reports/:entity_type/',
  tbValidator(
    'param',
    Type.Object({
      entity_type: Type.Union([
        Type.Literal('presidential'),
        Type.Literal('pac-party'),
        Type.Literal('house-senate'),
        Type.Literal('ie-only'),
      ]),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      min_debts_owed_amount: Type.Optional(Type.String()),
      max_debts_owed_expenditures: Type.Optional(Type.String()),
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
      year: Type.Optional(
        Type.Array(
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
      ),
      max_cash_on_hand_end_period_amount: Type.Optional(Type.String()),
      filer_type: Type.Optional(Type.Union([Type.Literal('e-file'), Type.Literal('paper')])),
      max_party_coordinated_expenditures: Type.Optional(Type.String()),
      q_spender: Type.Optional(Type.Array(Type.String())),
      max_receipt_date: Type.Optional(Type.String({ format: 'date' })),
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
      max_independent_expenditures: Type.Optional(Type.String()),
      min_party_coordinated_expenditures: Type.Optional(Type.String()),
      committee_type: Type.Optional(Type.Array(Type.String())),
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
      min_total_contributions: Type.Optional(Type.String()),
      api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
      min_cash_on_hand_end_period_amount: Type.Optional(Type.String()),
      min_receipt_date: Type.Optional(Type.String({ format: 'date' })),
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
      min_independent_expenditures: Type.Optional(Type.String()),
      q_filer: Type.Optional(Type.Array(Type.String())),
      max_disbursements_amount: Type.Optional(Type.String()),
      max_total_contributions: Type.Optional(Type.String()),
      cycle: Type.Optional(
        Type.Array(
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
      ),
      amendment_indicator: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal(''),
            Type.Literal('N'),
            Type.Literal('A'),
            Type.Literal('T'),
            Type.Literal('C'),
            Type.Literal('M'),
            Type.Literal('S'),
          ]),
        ),
      ),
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
      max_receipts_amount: Type.Optional(Type.String()),
      is_amended: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      min_disbursements_amount: Type.Optional(Type.String()),
      min_receipts_amount: Type.Optional(Type.String()),
      candidate_id: Type.Optional(Type.String()),
      beginning_image_number: Type.Optional(Type.Array(Type.String())),
      sort: Type.Optional(Type.Array(Type.String(), { default: ['-coverage_end_date'] })),
      committee_id: Type.Optional(Type.Array(Type.String())),
      report_type: Type.Optional(Type.Array(Type.String())),
      most_recent: Type.Optional(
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
