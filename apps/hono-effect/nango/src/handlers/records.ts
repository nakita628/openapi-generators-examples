import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const recordsHandler = new Hono()
  .get(
    '/records',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
          filter: Schema.optionalKey(Schema.Literals(['added', 'updated', 'deleted'])),
          modified_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          delta: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
            ),
          ),
          variant: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'connection-id': Schema.String, 'provider-config-key': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/records/prune',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'connection-id': Schema.String, 'provider-config-key': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({ description: 'The data model to prune records from' }),
          variant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The variant of the model' }),
          ),
          until_cursor: Schema.String.annotate({
            description:
              'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
          }),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ).annotate({
              description:
                'The maximum number of records to prune in this request. Defaults to 1000.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
