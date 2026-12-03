import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  describeRoute({
    operationId: 'createUpload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    extension: Schema.String,
                    filesize: Schema.Number.check(Schema.isInt()),
                    height: Schema.Number.check(Schema.isInt()),
                    human_filesize: Schema.String,
                    id: Schema.Number.check(Schema.isInt()),
                    original_filename: Schema.String,
                    retain_hours: Schema.NullOr(Schema.String),
                    short_path: Schema.String,
                    short_url: Schema.String,
                    thumbnail_height: Schema.Number.check(Schema.isInt()),
                    thumbnail_width: Schema.Number.check(Schema.isInt()),
                    url: Schema.String,
                    width: Schema.Number.check(Schema.isInt()),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'dominant_color',
                        'extension',
                        'filesize',
                        'height',
                        'human_filesize',
                        'id',
                        'original_filename',
                        'retain_hours',
                        'short_path',
                        'short_url',
                        'thumbnail_height',
                        'thumbnail_width',
                        'url',
                        'width',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
        description: 'file uploaded',
      },
    },
    summary: 'Creates an upload',
    tags: ['Uploads'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          file: Schema.optionalKey(Schema.Unknown),
          synchronous: Schema.optionalKey(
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
              .annotate({ description: 'Use this flag to return an id and url' }),
          ),
          type: Schema.Literals([
            'avatar',
            'profile_background',
            'card_background',
            'custom_emoji',
            'composer',
          ]),
          user_id: Schema.optionalKey(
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
              .annotate({ description: 'required if uploading an avatar' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['file', 'synchronous', 'type', 'user_id'].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
