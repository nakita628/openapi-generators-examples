import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const transactionAccountsHandler = new Hono()
  .get(
    '/transaction_accounts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transaction_accounts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          institution_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The unique identifier of a new institution for the transaction account.',
              jsonSchemaExamples: [42],
            }),
          ),
          starting_balance: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The starting balance amount of the transaction account.',
              jsonSchemaExamples: [3547.45],
            }),
          ),
          starting_balance_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The starting balance date of the transaction account.',
              jsonSchemaExamples: ['2015-03-15'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction_accounts/:id/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          updated_since: Schema.optionalKey(Schema.String),
          uncategorised: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          type: Schema.optionalKey(Schema.Literals(['debit', 'credit'])),
          needs_review: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction_accounts/:id/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
            jsonSchemaExamples: [11.5],
          }),
          category_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The unique identifier of a category for the transaction.',
              jsonSchemaExamples: [42],
            }),
          ),
          cheque_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'A cheque number for the transaction.' }),
          ),
          date: Schema.String.annotate({
            description: 'The date when the transaction occurred.',
            jsonSchemaExamples: ['2018-02-27'],
          }),
          is_transfer: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the transaction should be indicated as a transfer.',
              jsonSchemaExamples: [false],
            }),
          ),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A set of comma-separated labels for the transaction.',
              jsonSchemaExamples: ['lunch,mexican'],
            }),
          ),
          memo: Schema.optionalKey(
            Schema.String.annotate({ description: 'A memo for the transaction.' }),
          ),
          needs_review: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the transaction needs to be reviewed or not.',
              jsonSchemaExamples: [false],
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A note for the transaction.',
              jsonSchemaExamples: ['I really enjoyed the loaded corn chips'],
            }),
          ),
          payee: Schema.String.annotate({
            description: 'The payee/merchant of the transaction.',
            jsonSchemaExamples: ['Tex Otago'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
