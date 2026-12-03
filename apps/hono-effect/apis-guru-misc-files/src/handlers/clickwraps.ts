import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const clickwrapsHandler = new Hono()
  .get(
    '/clickwraps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clickwraps',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Body text of Clickwrap (supports Markdown formatting).',
              jsonSchemaExamples: ['[Legal body text]'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
              jsonSchemaExamples: ['Example Site NDA for Files.com Use'],
            }),
          ),
          use_with_bundles: Schema.optionalKey(
            Schema.Literals(['none', 'available', 'require']).annotate({
              description: 'Use this Clickwrap for Bundles?',
              jsonSchemaExamples: ['example'],
            }),
          ),
          use_with_inboxes: Schema.optionalKey(
            Schema.Literals(['none', 'available', 'require']).annotate({
              description: 'Use this Clickwrap for Inboxes?',
              jsonSchemaExamples: ['example'],
            }),
          ),
          use_with_users: Schema.optionalKey(
            Schema.Literals(['none', 'require']).annotate({
              description:
                'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
              jsonSchemaExamples: ['example'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clickwraps/:id',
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clickwraps/:id',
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clickwraps/:id',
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Body text of Clickwrap (supports Markdown formatting).',
              jsonSchemaExamples: ['[Legal body text]'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
              jsonSchemaExamples: ['Example Site NDA for Files.com Use'],
            }),
          ),
          use_with_bundles: Schema.optionalKey(
            Schema.Literals(['none', 'available', 'require']).annotate({
              description: 'Use this Clickwrap for Bundles?',
              jsonSchemaExamples: ['example'],
            }),
          ),
          use_with_inboxes: Schema.optionalKey(
            Schema.Literals(['none', 'available', 'require']).annotate({
              description: 'Use this Clickwrap for Inboxes?',
              jsonSchemaExamples: ['example'],
            }),
          ),
          use_with_users: Schema.optionalKey(
            Schema.Literals(['none', 'require']).annotate({
              description:
                'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
              jsonSchemaExamples: ['example'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
