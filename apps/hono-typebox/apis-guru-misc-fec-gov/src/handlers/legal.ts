import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const legalHandler = new Hono().get(
  '/legal/search/',
  tbValidator(
    'query',
    Type.Object({
      hits_returned: Type.Optional(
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
      af_report_year: Type.Optional(Type.String()),
      case_max_open_date: Type.Optional(Type.String({ format: 'date' })),
      ao_max_issue_date: Type.Optional(Type.String({ format: 'date' })),
      case_statutory_citation: Type.Optional(Type.Array(Type.String())),
      case_respondents: Type.Optional(Type.String()),
      q: Type.Optional(Type.String()),
      ao_min_issue_date: Type.Optional(Type.String({ format: 'date' })),
      af_max_fd_date: Type.Optional(Type.String({ format: 'date' })),
      from_hit: Type.Optional(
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
      af_fd_fine_amount: Type.Optional(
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
      type: Type.Optional(Type.String()),
      api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
      af_name: Type.Optional(Type.Array(Type.String())),
      ao_requestor_type: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
            Type.Literal(5),
            Type.Literal(6),
            Type.Literal(7),
            Type.Literal(8),
            Type.Literal(9),
            Type.Literal(10),
            Type.Literal(11),
            Type.Literal(12),
            Type.Literal(13),
            Type.Literal(14),
            Type.Literal(15),
            Type.Literal(16),
          ]),
        ),
      ),
      ao_statutory_citation: Type.Optional(Type.Array(Type.String())),
      ao_entity_name: Type.Optional(Type.Array(Type.String())),
      mur_type: Type.Optional(Type.String()),
      ao_regulatory_citation: Type.Optional(Type.Array(Type.String())),
      af_committee_id: Type.Optional(Type.String()),
      ao_requestor: Type.Optional(Type.String()),
      case_citation_require_all: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      af_min_fd_date: Type.Optional(Type.String({ format: 'date' })),
      ao_is_pending: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      af_rtb_fine_amount: Type.Optional(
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
      case_election_cycles: Type.Optional(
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
      ao_category: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('F'),
            Type.Literal('V'),
            Type.Literal('D'),
            Type.Literal('R'),
            Type.Literal('W'),
            Type.Literal('C'),
            Type.Literal('S'),
          ]),
        ),
      ),
      ao_citation_require_all: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      case_dispositions: Type.Optional(Type.Array(Type.String())),
      af_max_rtb_date: Type.Optional(Type.String({ format: 'date' })),
      case_min_open_date: Type.Optional(Type.String({ format: 'date' })),
      case_max_close_date: Type.Optional(Type.String({ format: 'date' })),
      ao_min_request_date: Type.Optional(Type.String({ format: 'date' })),
      ao_status: Type.Optional(Type.String()),
      case_doc_category_id: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('1'),
            Type.Literal('2'),
            Type.Literal('3'),
            Type.Literal('4'),
            Type.Literal('5'),
            Type.Literal('6'),
          ]),
        ),
      ),
      af_min_rtb_date: Type.Optional(Type.String({ format: 'date' })),
      ao_name: Type.Optional(Type.Array(Type.String())),
      case_regulatory_citation: Type.Optional(Type.Array(Type.String())),
      ao_no: Type.Optional(Type.Array(Type.String())),
      case_min_close_date: Type.Optional(Type.String({ format: 'date' })),
      sort: Type.Optional(Type.String()),
      ao_max_request_date: Type.Optional(Type.String({ format: 'date' })),
      case_no: Type.Optional(Type.Array(Type.String())),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
