import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:id',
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
    '/categories/:id',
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
          colour: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new CSS-style hex colour for the category.',
              jsonSchemaExamples: ['#e0e7ff'],
            }),
          ),
          is_bill: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set the category as a bill category.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_transfer: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set the category as a transfer category.',
              jsonSchemaExamples: [false],
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The unique identifier of a parent category for the category, making this category a child of that category.',
              jsonSchemaExamples: [42],
            }),
          ),
          refund_behaviour: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['debits_are_deductions', 'credits_are_refunds']),
            ).annotate({
              description: 'Set the refund behaviour of the category.',
              jsonSchemaExamples: ['credits_are_refunds'],
            }),
          ),
          roll_up: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set the category to be rolled up into its parent category.',
              jsonSchemaExamples: [false],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new title for the category.',
              jsonSchemaExamples: ['Food'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:id',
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
  .post(
    '/categories/:id/category_rules',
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
        Schema.StructWithRest(
          Schema.Struct({
            apply_to_all: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Apply the created category rule to all transactions.',
                jsonSchemaExamples: [false],
              }),
            ),
            apply_to_uncategorised: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Apply the created category rule to all uncategorised transactions.',
                jsonSchemaExamples: [true],
              }),
            ),
            payee_matches: Schema.String.annotate({
              description: 'The keyword/s to match the transaction payees.',
              jsonSchemaExamples: ['Countdown'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['category_id'].every((key) => key in input))),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id/transactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
