import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const idHandler = new Hono()
  .delete('/:id', (c) => { throw new Error('Not implemented') })
  .get('/:id/info', (c) => { throw new Error('Not implemented') })
  .put(
    '/:id/info',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the media file.',
              jsonSchemaExamples: ['This is a very important recording. Do not delete.'],
            }),
          ),
          max_downloads_allowed: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'The maximum number of times the file may be downloaded. Unlimited when not provided.',
                jsonSchemaExamples: [100],
              }),
          ),
          metadata_primary: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string containing metadata about the media file.',
              jsonSchemaExamples: ['foo,bar'],
            }),
          ),
          metadata_secondary: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string containing further metadata about the media file.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The MIME type of the media file.',
              jsonSchemaExamples: ['audio/vnd.wave'],
            }),
          ),
          public: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Whether the item is publicly available without authentication.',
                jsonSchemaExamples: [true],
              }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string containing a title for the media file.',
              jsonSchemaExamples: ['Very important recording'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
