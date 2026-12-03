import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CommitteeHistorySchema,
  IETotalsByCandidatePageSchema,
  OffsetInfoSchema,
  ScheduleAByEmployerPageSchema,
  ScheduleAByOccupationPageSchema,
  ScheduleABySizeCandidatePageSchema,
  ScheduleABySizePageSchema,
  ScheduleAByStateCandidatePageSchema,
  ScheduleAByStatePageSchema,
  ScheduleAByStateRecipientTotalsPageSchema,
  ScheduleAByZipPageSchema,
  ScheduleAEfilePageSchema,
  ScheduleAPageSchema,
  ScheduleBByPurposePageSchema,
  ScheduleBByRecipientIDPageSchema,
  ScheduleBByRecipientPageSchema,
  ScheduleBEfilePageSchema,
  ScheduleBPageSchema,
  ScheduleEByCandidatePageSchema,
  ScheduleEEfilePageSchema,
  ScheduleEPageSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const schedulesHandler = new Hono()
  .get(
    '/schedules/schedule_a/',
    describeRoute({
      description:
        '\nThis description is for both ​`/schedules​/schedule_a​/` and ​ `/schedules​/schedule_a​/{sub_id}​/`.\n\nThis endpoint provides itemized receipts. Schedule A records describe itemized receipts, including contributions from individuals. If you are interested in contributions from an individual, use the `/schedules/schedule_a/` endpoint. For a more complete description of all Schedule A records visit [About receipts data](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/about-receipts-data/). If you are interested in our "is_individual" methodology visit our [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology/).\n\n​The `/schedules​/schedule_a​/` endpoint is not paginated by page number. This endpoint uses keyset pagination to improve query performance and these indices are required to properly page through this large dataset. To request the next page, you should append the values found in the `last_indexes` object from pagination to the URL of your last request as additional parameters. \nFor example, when sorting by `contribution_receipt_date`, you might receive a page of results with the two scenarios of following pagination information:\n\ncase #1:\n```\npagination: {\n    pages: 2152643,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880619",\n        last_contribution_receipt_date: "2014-01-01"\n    }\n}\n```\n<br/>\ncase #2 (results which include contribution_receipt_date = NULL):\n\n```\npagination: {\n    pages: 2152644,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880639",\n        sort_null_only: True\n    }\n}\n```\nTo fetch the next page of sorted results, append `last_index=230880619` and `last_contribution_receipt_date=2014-01-01` to the URL and when reaching `contribution_receipt_date=NULL`, append `last_index=230880639` and `sort_null_only=True`. We strongly advise paging through these results using sort indices. The default sort is acending by `contribution_receipt_date` (`deprecated`, will be descending). If you do not page using sort indices, some transactions may be unintentionally filtered out.\n\nCalls to ​`/schedules​/schedule_a​/` may return many records. For large result sets, the record counts found in the pagination object are approximate; you will need to page through the records until no records are returned.\n\nTo avoid throwing the "out of range" exception on the last page, one recommandation is to use total count and `per_page` to control the traverse loop of results.\n\n​The `/schedules​/schedule_a​/{sub_id}​/` endpoint returns a single transaction, but it does include a pagination object class. Please ignore the information in that object class.\n\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleAPageSchema)) },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_load_date: Type.Optional(Type.String({ format: 'date' })),
          max_amount: Type.Optional(Type.String()),
          max_image_number: Type.Optional(Type.String()),
          contributor_occupation: Type.Optional(Type.Array(Type.String())),
          recipient_committee_designation: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('A'),
                Type.Literal('J'),
                Type.Literal('P'),
                Type.Literal('U'),
                Type.Literal('B'),
                Type.Literal('D'),
              ]),
            ),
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
          is_individual: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          line_number: Type.Optional(Type.String()),
          contributor_type: Type.Optional(
            Type.Array(Type.Union([Type.Literal('individual'), Type.Literal('committee')])),
          ),
          recipient_committee_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('C'),
                Type.Literal('D'),
                Type.Literal('E'),
                Type.Literal('H'),
                Type.Literal('I'),
                Type.Literal('N'),
                Type.Literal('O'),
                Type.Literal('P'),
                Type.Literal('Q'),
                Type.Literal('S'),
                Type.Literal('U'),
                Type.Literal('V'),
                Type.Literal('W'),
                Type.Literal('X'),
                Type.Literal('Y'),
                Type.Literal('Z'),
              ]),
            ),
          ),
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
          contributor_zip: Type.Optional(Type.Array(Type.String())),
          contributor_city: Type.Optional(Type.Array(Type.String())),
          last_index: Type.Optional(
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
          last_contribution_receipt_amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          contributor_id: Type.Optional(Type.Array(Type.String())),
          recipient_committee_org_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('C'),
                Type.Literal('L'),
                Type.Literal('M'),
                Type.Literal('T'),
                Type.Literal('V'),
                Type.Literal('W'),
              ]),
            ),
          ),
          contributor_state: Type.Optional(Type.Array(Type.String())),
          sort: Type.Optional(Type.String({ default: '-contribution_receipt_date' })),
          two_year_transaction_period: Type.Optional(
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
          min_date: Type.Optional(Type.String({ format: 'date' })),
          committee_id: Type.Optional(Type.Array(Type.String())),
          contributor_employer: Type.Optional(Type.Array(Type.String())),
          min_load_date: Type.Optional(Type.String({ format: 'date' })),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          last_contribution_receipt_date: Type.Optional(Type.String({ format: 'date' })),
          min_image_number: Type.Optional(Type.String()),
          contributor_name: Type.Optional(Type.Array(Type.String())),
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
          image_number: Type.Optional(Type.Array(Type.String())),
          min_amount: Type.Optional(Type.String()),
          max_date: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_employer/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s employer name. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleAByEmployerPageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          employer: Type.Optional(Type.Array(Type.String())),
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_occupation/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s occupation. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleAByOccupationPageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          occupation: Type.Optional(Type.Array(Type.String())),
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_size/',
    describeRoute({
      description:
        '\nThis endpoint provides individual contributions received by a committee, aggregated by size:\n\n```\n - $200 and under\n - $200.01 - $499.99\n - $500 - $999.99\n - $1000 - $1999.99\n - $2000 +\n```\n\nThe $200.00 and under category includes contributions of $200 or less combined with unitemized individual contributions.\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleABySizePageSchema)) },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          size: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(0),
                Type.Literal(200),
                Type.Literal(500),
                Type.Literal(1000),
                Type.Literal(2000),
              ]),
            ),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_size/by_candidate/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by size of contribution and candidate. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleABySizeCandidatePageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          candidate_id: Type.Array(Type.String()),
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
          cycle: Type.Array(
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
          election_full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_state/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s state. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleAByStatePageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          hide_null: Type.Optional(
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
          state: Type.Optional(Type.Array(Type.String())),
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String({ default: '-total' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_state/by_candidate/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by contributor’s state and candidate. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleAByStateCandidatePageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          candidate_id: Type.Array(Type.String()),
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
          cycle: Type.Array(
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
          election_full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_state/by_candidate/totals/',
    describeRoute({
      description:
        '\nItemized individual contributions aggregated by contributor’s state, candidate, committee type and cycle. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleAByStateCandidatePageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          candidate_id: Type.Array(Type.String()),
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
          cycle: Type.Array(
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
          election_full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_state/totals/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by contributor’s state, committee type and cycle. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleAByStateRecipientTotalsPageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          committee_type: Type.Optional(Type.Array(Type.String())),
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
          state: Type.Optional(Type.Array(Type.String())),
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
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String({ default: 'cycle' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_zip/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s ZIP code. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleAByZipPageSchema)) },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          zip: Type.Optional(Type.Array(Type.String())),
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
          state: Type.Optional(Type.Array(Type.String())),
          committee_id: Type.Optional(Type.Array(Type.String())),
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
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/efile/',
    describeRoute({
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleAEfilePageSchema)) },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_amount: Type.Optional(Type.String()),
          contributor_occupation: Type.Optional(Type.Array(Type.String())),
          max_image_number: Type.Optional(Type.String()),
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
          line_number: Type.Optional(Type.String()),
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
          contributor_city: Type.Optional(Type.Array(Type.String())),
          contributor_state: Type.Optional(Type.Array(Type.String())),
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
          sort: Type.Optional(Type.String({ default: '-contribution_receipt_date' })),
          committee_id: Type.Optional(Type.Array(Type.String())),
          min_date: Type.Optional(Type.String({ format: 'date' })),
          contributor_employer: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          contributor_name: Type.Optional(Type.Array(Type.String())),
          min_image_number: Type.Optional(Type.String()),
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
          image_number: Type.Optional(Type.Array(Type.String())),
          min_amount: Type.Optional(Type.String()),
          max_date: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/:sub_id/',
    describeRoute({
      description:
        '\nThis description is for both ​`/schedules​/schedule_a​/` and ​ `/schedules​/schedule_a​/{sub_id}​/`.\n\nThis endpoint provides itemized receipts. Schedule A records describe itemized receipts, including contributions from individuals. If you are interested in contributions from an individual, use the `/schedules/schedule_a/` endpoint. For a more complete description of all Schedule A records visit [About receipts data](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/about-receipts-data/). If you are interested in our "is_individual" methodology visit our [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology/).\n\n​The `/schedules​/schedule_a​/` endpoint is not paginated by page number. This endpoint uses keyset pagination to improve query performance and these indices are required to properly page through this large dataset. To request the next page, you should append the values found in the `last_indexes` object from pagination to the URL of your last request as additional parameters. \nFor example, when sorting by `contribution_receipt_date`, you might receive a page of results with the two scenarios of following pagination information:\n\ncase #1:\n```\npagination: {\n    pages: 2152643,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880619",\n        last_contribution_receipt_date: "2014-01-01"\n    }\n}\n```\n<br/>\ncase #2 (results which include contribution_receipt_date = NULL):\n\n```\npagination: {\n    pages: 2152644,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880639",\n        sort_null_only: True\n    }\n}\n```\nTo fetch the next page of sorted results, append `last_index=230880619` and `last_contribution_receipt_date=2014-01-01` to the URL and when reaching `contribution_receipt_date=NULL`, append `last_index=230880639` and `sort_null_only=True`. We strongly advise paging through these results using sort indices. The default sort is acending by `contribution_receipt_date` (`deprecated`, will be descending). If you do not page using sort indices, some transactions may be unintentionally filtered out.\n\nCalls to ​`/schedules​/schedule_a​/` may return many records. For large result sets, the record counts found in the pagination object are approximate; you will need to page through the records until no records are returned.\n\nTo avoid throwing the "out of range" exception on the last page, one recommandation is to use total count and `per_page` to control the traverse loop of results.\n\n​The `/schedules​/schedule_a​/{sub_id}​/` endpoint returns a single transaction, but it does include a pagination object class. Please ignore the information in that object class.\n\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleAPageSchema)) },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sub_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_load_date: Type.Optional(Type.String({ format: 'date' })),
          max_amount: Type.Optional(Type.String()),
          max_image_number: Type.Optional(Type.String()),
          contributor_occupation: Type.Optional(Type.Array(Type.String())),
          recipient_committee_designation: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('A'),
                Type.Literal('J'),
                Type.Literal('P'),
                Type.Literal('U'),
                Type.Literal('B'),
                Type.Literal('D'),
              ]),
            ),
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
          is_individual: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          line_number: Type.Optional(Type.String()),
          contributor_type: Type.Optional(
            Type.Array(Type.Union([Type.Literal('individual'), Type.Literal('committee')])),
          ),
          recipient_committee_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('C'),
                Type.Literal('D'),
                Type.Literal('E'),
                Type.Literal('H'),
                Type.Literal('I'),
                Type.Literal('N'),
                Type.Literal('O'),
                Type.Literal('P'),
                Type.Literal('Q'),
                Type.Literal('S'),
                Type.Literal('U'),
                Type.Literal('V'),
                Type.Literal('W'),
                Type.Literal('X'),
                Type.Literal('Y'),
                Type.Literal('Z'),
              ]),
            ),
          ),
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
          contributor_zip: Type.Optional(Type.Array(Type.String())),
          contributor_city: Type.Optional(Type.Array(Type.String())),
          last_index: Type.Optional(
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
          last_contribution_receipt_amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          contributor_id: Type.Optional(Type.Array(Type.String())),
          recipient_committee_org_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('C'),
                Type.Literal('L'),
                Type.Literal('M'),
                Type.Literal('T'),
                Type.Literal('V'),
                Type.Literal('W'),
              ]),
            ),
          ),
          contributor_state: Type.Optional(Type.Array(Type.String())),
          sort: Type.Optional(Type.String({ default: '-contribution_receipt_date' })),
          two_year_transaction_period: Type.Optional(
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
          min_date: Type.Optional(Type.String({ format: 'date' })),
          committee_id: Type.Optional(Type.Array(Type.String())),
          contributor_employer: Type.Optional(Type.Array(Type.String())),
          min_load_date: Type.Optional(Type.String({ format: 'date' })),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          last_contribution_receipt_date: Type.Optional(Type.String({ format: 'date' })),
          min_image_number: Type.Optional(Type.String()),
          contributor_name: Type.Optional(Type.Array(Type.String())),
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
          image_number: Type.Optional(Type.Array(Type.String())),
          min_amount: Type.Optional(Type.String()),
          max_date: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/',
    describeRoute({
      description:
        '\nSchedule B filings describe itemized disbursements. This data\nexplains how committees and other filers spend their money. These figures are\nreported as part of forms F3, F3X and F3P.\n\nThe data is divided in two-year periods, called `two_year_transaction_period`, which\nis derived from the `report_year` submitted of the corresponding form. If no value is supplied, the results will\ndefault to the most recent two-year period that is named after the ending,\neven-numbered year.\n\nDue to the large quantity of Schedule B filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `disbursement_date`, you might receive a page of\nresults with the following pagination information:\n\n```\npagination: {\n    pages: 965191,\n    per_page: 20,\n    count: 19303814,\n    last_indexes: {\n        last_index: "230906248",\n        last_disbursement_date: "2014-07-04"\n    }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=230906248` and\n`last_disbursement_date=2014-07-04` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date, e.g.\n`last_disbursement_date`), otherwise some resources may be unintentionally filtered out.\nThis resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule B data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleBPageSchema)) },
          },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          disbursement_description: Type.Optional(Type.Array(Type.String())),
          max_amount: Type.Optional(Type.String()),
          max_image_number: Type.Optional(Type.String()),
          image_number: Type.Optional(Type.Array(Type.String())),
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
          last_disbursement_date: Type.Optional(Type.String({ format: 'date' })),
          line_number: Type.Optional(Type.String()),
          spender_committee_designation: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('A'),
                Type.Literal('J'),
                Type.Literal('P'),
                Type.Literal('U'),
                Type.Literal('B'),
                Type.Literal('D'),
              ]),
            ),
          ),
          last_disbursement_amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          last_index: Type.Optional(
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
          spender_committee_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('C'),
                Type.Literal('D'),
                Type.Literal('E'),
                Type.Literal('H'),
                Type.Literal('I'),
                Type.Literal('N'),
                Type.Literal('O'),
                Type.Literal('P'),
                Type.Literal('Q'),
                Type.Literal('S'),
                Type.Literal('U'),
                Type.Literal('V'),
                Type.Literal('W'),
                Type.Literal('X'),
                Type.Literal('Y'),
                Type.Literal('Z'),
              ]),
            ),
          ),
          sort: Type.Optional(Type.String({ default: '-disbursement_date' })),
          two_year_transaction_period: Type.Optional(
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
          min_date: Type.Optional(Type.String({ format: 'date' })),
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          disbursement_purpose_category: Type.Optional(Type.Array(Type.String())),
          recipient_name: Type.Optional(Type.Array(Type.String())),
          recipient_state: Type.Optional(Type.Array(Type.String())),
          recipient_city: Type.Optional(Type.Array(Type.String())),
          min_image_number: Type.Optional(Type.String()),
          spender_committee_org_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('C'),
                Type.Literal('L'),
                Type.Literal('M'),
                Type.Literal('T'),
                Type.Literal('V'),
                Type.Literal('W'),
              ]),
            ),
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
          recipient_committee_id: Type.Optional(Type.Array(Type.String())),
          min_amount: Type.Optional(Type.String()),
          max_date: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/by_purpose/',
    describeRoute({
      description:
        '\nSchedule B disbursements aggregated by disbursement purpose category. To avoid double counting,\nmemoed items are not included.\nPurpose is a combination of transaction codes, category codes and disbursement description.\nInspect the `disbursement_purpose` sql function within the migrations for more details.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleBByPurposePageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          purpose: Type.Optional(Type.Array(Type.String())),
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/by_recipient/',
    describeRoute({
      description:
        '\nSchedule B disbursements aggregated by recipient name. To avoid double counting,\nmemoed items are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleBByRecipientPageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          recipient_name: Type.Optional(Type.Array(Type.String())),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/by_recipient_id/',
    describeRoute({
      description:
        '\nSchedule B disbursements aggregated by recipient committee ID, if applicable.\nTo avoid double counting, memoed items are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleBByRecipientIDPageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          recipient_id: Type.Optional(Type.Array(Type.String())),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/efile/',
    describeRoute({
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleBEfilePageSchema)) },
          },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          disbursement_description: Type.Optional(Type.Array(Type.String())),
          max_amount: Type.Optional(Type.String()),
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
          sort: Type.Optional(Type.String({ default: '-disbursement_date' })),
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          min_date: Type.Optional(Type.String({ format: 'date' })),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          recipient_state: Type.Optional(Type.Array(Type.String())),
          recipient_city: Type.Optional(Type.Array(Type.String())),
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
          image_number: Type.Optional(Type.Array(Type.String())),
          min_amount: Type.Optional(Type.String()),
          max_date: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/:sub_id/',
    describeRoute({
      description:
        '\nSchedule B filings describe itemized disbursements. This data\nexplains how committees and other filers spend their money. These figures are\nreported as part of forms F3, F3X and F3P.\n\nThe data is divided in two-year periods, called `two_year_transaction_period`, which\nis derived from the `report_year` submitted of the corresponding form. If no value is supplied, the results will\ndefault to the most recent two-year period that is named after the ending,\neven-numbered year.\n\nDue to the large quantity of Schedule B filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `disbursement_date`, you might receive a page of\nresults with the following pagination information:\n\n```\npagination: {\n    pages: 965191,\n    per_page: 20,\n    count: 19303814,\n    last_indexes: {\n        last_index: "230906248",\n        last_disbursement_date: "2014-07-04"\n    }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=230906248` and\n`last_disbursement_date=2014-07-04` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date, e.g.\n`last_disbursement_date`), otherwise some resources may be unintentionally filtered out.\nThis resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule B data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleBPageSchema)) },
          },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sub_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          disbursement_description: Type.Optional(Type.Array(Type.String())),
          max_amount: Type.Optional(Type.String()),
          max_image_number: Type.Optional(Type.String()),
          image_number: Type.Optional(Type.Array(Type.String())),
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
          last_disbursement_date: Type.Optional(Type.String({ format: 'date' })),
          line_number: Type.Optional(Type.String()),
          spender_committee_designation: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('A'),
                Type.Literal('J'),
                Type.Literal('P'),
                Type.Literal('U'),
                Type.Literal('B'),
                Type.Literal('D'),
              ]),
            ),
          ),
          last_disbursement_amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          last_index: Type.Optional(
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
          spender_committee_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('C'),
                Type.Literal('D'),
                Type.Literal('E'),
                Type.Literal('H'),
                Type.Literal('I'),
                Type.Literal('N'),
                Type.Literal('O'),
                Type.Literal('P'),
                Type.Literal('Q'),
                Type.Literal('S'),
                Type.Literal('U'),
                Type.Literal('V'),
                Type.Literal('W'),
                Type.Literal('X'),
                Type.Literal('Y'),
                Type.Literal('Z'),
              ]),
            ),
          ),
          sort: Type.Optional(Type.String({ default: '-disbursement_date' })),
          two_year_transaction_period: Type.Optional(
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
          min_date: Type.Optional(Type.String({ format: 'date' })),
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          disbursement_purpose_category: Type.Optional(Type.Array(Type.String())),
          recipient_name: Type.Optional(Type.Array(Type.String())),
          recipient_state: Type.Optional(Type.Array(Type.String())),
          recipient_city: Type.Optional(Type.Array(Type.String())),
          min_image_number: Type.Optional(Type.String()),
          spender_committee_org_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('C'),
                Type.Literal('L'),
                Type.Literal('M'),
                Type.Literal('T'),
                Type.Literal('V'),
                Type.Literal('W'),
              ]),
            ),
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
          recipient_committee_id: Type.Optional(Type.Array(Type.String())),
          min_amount: Type.Optional(Type.String()),
          max_date: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_c/',
    describeRoute({
      description:
        '\nSchedule C shows all loans, endorsements and loan guarantees a committee\nreceives or makes.\n\nThe committee continues to report the loan until it is repaid.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Optional(OffsetInfoSchema),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          action_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_name: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Name of candidate running for office' }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_office_district: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_office_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          committee: Type.Optional(CommitteeHistorySchema),
                          committee_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                              }),
                              Type.Null(),
                            ]),
                          ),
                          cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          due_date_terms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          election_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          election_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          entity_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          fec_committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          fec_election_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          fec_election_type_year: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          image_number: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          incurred_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date' }), Type.Null()]),
                          ),
                          interest_rate_terms: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          load_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                          ),
                          loan_balance: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                          loan_source_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          loan_source_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_name: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Source of the loan (i.e., bank loan, brokerage account, credit card, home equity line of credit,               other line of credit, or personal funds of the candidate',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          loan_source_prefix: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_street_1: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_street_2: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_suffix: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_zip: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          original_loan_amount: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          original_sub_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          payment_to_date: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                          pdf_url: Type.Optional(Type.String()),
                          personally_funded: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          report_type: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          report_year: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          schedule_a_line_number: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          schedule_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          secured_ind: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          sub_id: Type.Optional(Type.String()),
                          transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['loans'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          min_incurred_date: Type.Optional(Type.String({ format: 'date' })),
          candidate_name: Type.Optional(Type.Array(Type.String())),
          max_amount: Type.Optional(Type.String()),
          max_image_number: Type.Optional(Type.String()),
          sort_nulls_last: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
          line_number: Type.Optional(Type.String()),
          max_incurred_date: Type.Optional(Type.String({ format: 'date' })),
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
          last_index: Type.Optional(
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
          loan_source_name: Type.Optional(Type.Array(Type.String())),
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
          sort: Type.Optional(Type.String({ default: '-incurred_date' })),
          max_payment_to_date: Type.Optional(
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
          min_payment_to_date: Type.Optional(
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          min_image_number: Type.Optional(Type.String()),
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
          image_number: Type.Optional(Type.Array(Type.String())),
          min_amount: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_c/:sub_id/',
    describeRoute({
      description:
        '\nSchedule C shows all loans, endorsements and loan guarantees a committee\nreceives or makes.\n\nThe committee continues to report the loan until it is repaid.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Optional(OffsetInfoSchema),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          action_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_name: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Name of candidate running for office' }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_office_district: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_office_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          committee: Type.Optional(CommitteeHistorySchema),
                          committee_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                              }),
                              Type.Null(),
                            ]),
                          ),
                          cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          due_date_terms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          election_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          election_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          entity_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          fec_committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          fec_election_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          fec_election_type_year: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          image_number: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          incurred_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date' }), Type.Null()]),
                          ),
                          interest_rate_terms: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          load_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                          ),
                          loan_balance: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                          loan_source_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          loan_source_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_name: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Source of the loan (i.e., bank loan, brokerage account, credit card, home equity line of credit,               other line of credit, or personal funds of the candidate',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          loan_source_prefix: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_street_1: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_street_2: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_suffix: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          loan_source_zip: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          original_loan_amount: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          original_sub_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          payment_to_date: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                          pdf_url: Type.Optional(Type.String()),
                          personally_funded: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          report_type: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          report_year: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          schedule_a_line_number: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          schedule_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          secured_ind: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          sub_id: Type.Optional(Type.String()),
                          transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['loans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sub_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          sort: Type.Optional(Type.String()),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_d/',
    describeRoute({
      description:
        '\nSchedule D, it shows debts and obligations owed to or by the committee that are\nrequired to be disclosed.\n\n\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Optional(OffsetInfoSchema),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          action_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          amount_incurred_period: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          candidate_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_name: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Name of candidate running for office' }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_office_district: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          committee: Type.Optional(CommitteeHistorySchema),
                          committee_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                              }),
                              Type.Null(),
                            ]),
                          ),
                          committee_name: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          conduit_committee_city: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_street1: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_street2: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_zip: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          creditor_debtor_city: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_prefix: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_street1: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_street2: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_suffix: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          election_cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          image_number: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          load_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date' }), Type.Null()]),
                          ),
                          nature_of_debt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          original_sub_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          outstanding_balance_beginning_of_period: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          outstanding_balance_close_of_period: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          payment_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                          pdf_url: Type.Optional(Type.String()),
                          report_type: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          report_year: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          schedule_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          sub_id: Type.Optional(Type.String()),
                          transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['debts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          creditor_debtor_name: Type.Optional(Type.Array(Type.String())),
          max_image_number: Type.Optional(Type.String()),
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
          max_amount_outstanding_beginning: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          min_payment_period: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_amount_incurred: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nature_of_debt: Type.Optional(Type.String()),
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
          max_amount_outstanding_close: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          candidate_id: Type.Optional(Type.Array(Type.String())),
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
          min_date: Type.Optional(Type.String({ format: 'date' })),
          committee_id: Type.Optional(Type.Array(Type.String())),
          min_amount_outstanding_close: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          max_payment_period: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          min_image_number: Type.Optional(Type.String()),
          min_amount_incurred: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          image_number: Type.Optional(Type.Array(Type.String())),
          sort: Type.Optional(Type.String({ default: 'load_date' })),
          min_amount_outstanding_beginning: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_date: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_d/:sub_id/',
    describeRoute({
      description:
        '\nSchedule D, it shows debts and obligations owed to or by the committee that are\nrequired to be disclosed.\n\n\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Optional(OffsetInfoSchema),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          action_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          amount_incurred_period: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          candidate_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_name: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Name of candidate running for office' }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_office_district: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          committee: Type.Optional(CommitteeHistorySchema),
                          committee_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                              }),
                              Type.Null(),
                            ]),
                          ),
                          committee_name: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          conduit_committee_city: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_street1: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_street2: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_zip: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          creditor_debtor_city: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_prefix: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_street1: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_street2: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          creditor_debtor_suffix: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          election_cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          image_number: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          load_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date' }), Type.Null()]),
                          ),
                          nature_of_debt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          original_sub_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          outstanding_balance_beginning_of_period: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          outstanding_balance_close_of_period: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          payment_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                          pdf_url: Type.Optional(Type.String()),
                          report_type: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          report_year: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          schedule_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          sub_id: Type.Optional(Type.String()),
                          transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['debts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sub_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          sort: Type.Optional(Type.String({ default: 'load_date' })),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_e/',
    describeRoute({
      description:
        '\nSchedule E covers the line item expenditures for independent expenditures. For example, if a super PAC\nbought ads on TV to oppose a federal candidate, each ad purchase would be recorded here with\nthe expenditure amount, name and id of the candidate, and whether the ad supported or opposed the candidate.\n\nAn independent expenditure is an expenditure for a communication "expressly advocating the election or\ndefeat of a clearly identified candidate that is not made in cooperation, consultation, or concert with,\nor at the request or suggestion of, a candidate, a candidate’s authorized committee, or their agents, or\na political party or its agents."\n\nAggregates by candidate do not include 24 and 48 hour reports. This ensures we don\'t double count expenditures\nand the totals are more accurate. You can still find the information from 24 and 48 hour reports in\n`/schedule/schedule_e/`.\n\nDue to the large quantity of Schedule E filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `expenditure_amount`, you might receive a page of\nresults with the following pagination information:\n\n```\n "pagination": {\n    "count": 152623,\n    "last_indexes": {\n      "last_index": "3023037",\n      "last_expenditure_amount": -17348.5\n    },\n    "per_page": 20,\n    "pages": 7632\n  }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=3023037` and\n`last_expenditure_amount=` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date,\ne.g. `last_disbursement_date`), otherwise some resources may be unintentionally\nfiltered out.  This resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule E data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleEPageSchema)) },
          },
          description: '',
        },
      },
      tags: ['independent expenditures'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_dissemination_date: Type.Optional(Type.String({ format: 'date' })),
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
          payee_name: Type.Optional(Type.Array(Type.String())),
          q_spender: Type.Optional(Type.Array(Type.String())),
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
          last_index: Type.Optional(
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
          min_dissemination_date: Type.Optional(Type.String({ format: 'date' })),
          candidate_office_state: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          filing_form: Type.Optional(Type.Array(Type.String())),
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
          max_amount: Type.Optional(Type.String()),
          max_image_number: Type.Optional(Type.String()),
          min_filing_date: Type.Optional(Type.String({ format: 'date' })),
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
          support_oppose_indicator: Type.Optional(
            Type.Array(Type.Union([Type.Literal('S'), Type.Literal('O')])),
          ),
          candidate_office: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(''),
                Type.Literal('H'),
                Type.Literal('S'),
                Type.Literal('P'),
              ]),
            ),
          ),
          is_notice: Type.Optional(
            Type.Array(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          ),
          line_number: Type.Optional(Type.String()),
          last_expenditure_amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          last_expenditure_date: Type.Optional(Type.String({ format: 'date' })),
          candidate_id: Type.Optional(Type.Array(Type.String())),
          last_office_total_ytd: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          last_support_oppose_indicator: Type.Optional(Type.String()),
          min_date: Type.Optional(Type.String({ format: 'date' })),
          candidate_party: Type.Optional(Type.Array(Type.String())),
          committee_id: Type.Optional(Type.Array(Type.String())),
          min_image_number: Type.Optional(Type.String()),
          max_filing_date: Type.Optional(Type.String({ format: 'date' })),
          candidate_office_district: Type.Optional(Type.Array(Type.String())),
          min_amount: Type.Optional(Type.String()),
          image_number: Type.Optional(Type.Array(Type.String())),
          sort: Type.Optional(Type.String({ default: '-expenditure_date' })),
          max_date: Type.Optional(Type.String({ format: 'date' })),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_e/by_candidate/',
    describeRoute({
      description:
        '\nSchedule E receipts aggregated by recipient candidate. To avoid double\ncounting, memoed items are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleEByCandidatePageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['independent expenditures'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          office: Type.Optional(
            Type.Union([Type.Literal('house'), Type.Literal('senate'), Type.Literal('president')]),
          ),
          candidate_id: Type.Optional(Type.Array(Type.String())),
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
          district: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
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
          support_oppose: Type.Optional(Type.Union([Type.Literal('S'), Type.Literal('O')])),
          election_full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          committee_id: Type.Optional(Type.Array(Type.String())),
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
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_e/efile/',
    describeRoute({
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleEEfilePageSchema)) },
          },
          description: '',
        },
      },
      tags: ['independent expenditures'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          spender_name: Type.Optional(Type.Array(Type.String())),
          min_expenditure_date: Type.Optional(Type.String({ format: 'date' })),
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
          max_dissemination_date: Type.Optional(Type.String({ format: 'date' })),
          support_oppose_indicator: Type.Optional(
            Type.Array(Type.Union([Type.Literal('S'), Type.Literal('O')])),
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
          candidate_office: Type.Optional(
            Type.Union([Type.Literal(''), Type.Literal('H'), Type.Literal('S'), Type.Literal('P')]),
          ),
          is_notice: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          payee_name: Type.Optional(Type.Array(Type.String())),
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
          candidate_search: Type.Optional(Type.Array(Type.String())),
          max_expenditure_amount: Type.Optional(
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
          min_dissemination_date: Type.Optional(Type.String({ format: 'date' })),
          min_filed_date: Type.Optional(Type.String({ format: 'date' })),
          candidate_id: Type.Optional(Type.Array(Type.String())),
          candidate_office_state: Type.Optional(Type.Array(Type.String())),
          max_filed_date: Type.Optional(Type.String({ format: 'date' })),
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
          min_expenditure_amount: Type.Optional(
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
          committee_id: Type.Optional(Type.Array(Type.String())),
          candidate_party: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          max_expenditure_date: Type.Optional(Type.String({ format: 'date' })),
          filing_form: Type.Optional(Type.Array(Type.String())),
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
          candidate_office_district: Type.Optional(Type.Array(Type.String())),
          image_number: Type.Optional(Type.Array(Type.String())),
          sort: Type.Optional(Type.String({ default: '-expenditure_date' })),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_e/totals/by_candidate/',
    describeRoute({
      description:
        '\nTotal independent expenditure on supported or opposed candidates by cycle or candidate election year.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IETotalsByCandidatePageSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['independent expenditures'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          candidate_id: Type.Optional(Type.Array(Type.String())),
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
          election_full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_f/',
    describeRoute({
      description:
        '\nSchedule F, it shows all special expenditures a national or state party committee\nmakes in connection with the general election campaigns of federal candidates.\n\nThese coordinated party expenditures do not count against the contribution limits but are subject to other limits,\nthese limits are detailed in Chapter 7 of the FEC Campaign Guide for Political Party Committees.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Optional(OffsetInfoSchema),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          action_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          aggregate_general_election_expenditure: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          back_reference_schedule_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          back_reference_transaction_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_name: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Name of candidate running for office' }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_office_district: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          catolog_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          catolog_code_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          committee: Type.Optional(CommitteeHistorySchema),
                          committee_designated_coordinated_expenditure_indicator: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          committee_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                              }),
                              Type.Null(),
                            ]),
                          ),
                          committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          conduit_committee_city: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_street1: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_street2: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_zip: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          designated_committee_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          designated_committee_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          election_cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          entity_type_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          expenditure_amount: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          expenditure_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                          ),
                          expenditure_purpose_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          expenditure_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          expenditure_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          image_number: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          load_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                          ),
                          memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          memo_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          original_sub_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          payee_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          payee_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          payee_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          payee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          pdf_url: Type.Optional(Type.String()),
                          report_type: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          report_year: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          schedule_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          sub_id: Type.Optional(Type.String()),
                          subordinate_committee: Type.Optional(CommitteeHistorySchema),
                          subordinate_committee_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          unlimited_spending_flag: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          unlimited_spending_flag_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['party-coordinated expenditures'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_amount: Type.Optional(Type.String()),
          max_image_number: Type.Optional(Type.String()),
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
          line_number: Type.Optional(Type.String()),
          payee_name: Type.Optional(Type.Array(Type.String())),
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
          candidate_id: Type.Optional(Type.Array(Type.String())),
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
          min_date: Type.Optional(Type.String({ format: 'date' })),
          committee_id: Type.Optional(Type.Array(Type.String())),
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
          min_amount: Type.Optional(Type.String()),
          min_image_number: Type.Optional(Type.String()),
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
          image_number: Type.Optional(Type.Array(Type.String())),
          sort: Type.Optional(Type.String({ default: 'expenditure_date' })),
          max_date: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_f/:sub_id/',
    describeRoute({
      description:
        '\nSchedule F, it shows all special expenditures a national or state party committee\nmakes in connection with the general election campaigns of federal candidates.\n\nThese coordinated party expenditures do not count against the contribution limits but are subject to other limits,\nthese limits are detailed in Chapter 7 of the FEC Campaign Guide for Political Party Committees.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Optional(OffsetInfoSchema),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          action_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          aggregate_general_election_expenditure: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          back_reference_schedule_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          back_reference_transaction_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_first_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_last_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_name: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Name of candidate running for office' }),
                              Type.Null(),
                            ]),
                          ),
                          candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_office_district: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_office_state_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          catolog_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          catolog_code_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          committee: Type.Optional(CommitteeHistorySchema),
                          committee_designated_coordinated_expenditure_indicator: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          committee_id: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                              }),
                              Type.Null(),
                            ]),
                          ),
                          committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          conduit_committee_city: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_state: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_street1: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_street2: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          conduit_committee_zip: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          designated_committee_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          designated_committee_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          election_cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          entity_type_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          expenditure_amount: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          expenditure_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                          ),
                          expenditure_purpose_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          expenditure_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          expenditure_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          image_number: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          load_date: Type.Optional(
                            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                          ),
                          memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          memo_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          original_sub_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          payee_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          payee_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          payee_middle_name: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          payee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          pdf_url: Type.Optional(Type.String()),
                          report_type: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          report_year: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          schedule_type_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          sub_id: Type.Optional(Type.String()),
                          subordinate_committee: Type.Optional(CommitteeHistorySchema),
                          subordinate_committee_id: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          unlimited_spending_flag: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          unlimited_spending_flag_full: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['party-coordinated expenditures'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sub_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
