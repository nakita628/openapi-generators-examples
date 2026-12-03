import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FaxLineAddUserRequestSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineRemoveUserRequestSchema,
} from '../components'

export const faxLineHandler = new Hono()
  .put(
    '/fax_line/add_user',
    sValidator('json', Schema.toStandardSchemaV1(FaxLineAddUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax_line/area_codes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.Literals(['CA', 'US', 'UK']).annotate({ jsonSchemaExamples: ['US'] }),
          state: Schema.optionalKey(
            Schema.Literals([
              'AK',
              'AL',
              'AR',
              'AZ',
              'CA',
              'CO',
              'CT',
              'DC',
              'DE',
              'FL',
              'GA',
              'HI',
              'IA',
              'ID',
              'IL',
              'IN',
              'KS',
              'KY',
              'LA',
              'MA',
              'MD',
              'ME',
              'MI',
              'MN',
              'MO',
              'MS',
              'MT',
              'NC',
              'ND',
              'NE',
              'NH',
              'NJ',
              'NM',
              'NV',
              'NY',
              'OH',
              'OK',
              'OR',
              'PA',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VA',
              'VT',
              'WA',
              'WI',
              'WV',
              'WY',
            ]),
          ),
          province: Schema.optionalKey(
            Schema.Literals([
              'AB',
              'BC',
              'MB',
              'NB',
              'NL',
              'NT',
              'NS',
              'NU',
              'ON',
              'PE',
              'QC',
              'SK',
              'YT',
            ]),
          ),
          city: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax_line/create',
    sValidator('json', Schema.toStandardSchemaV1(FaxLineCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax_line',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.String.annotate({ jsonSchemaExamples: ['123-123-1234'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fax_line',
    sValidator('json', Schema.toStandardSchemaV1(FaxLineDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax_line/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
            }),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [20] }),
          show_team_lines: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fax_line/remove_user',
    sValidator('json', Schema.toStandardSchemaV1(FaxLineRemoveUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
