import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  describeRoute({
    summary: 'Creates an upload',
    tags: ['Uploads'],
    operationId: 'createUpload',
    responses: {
      '200': {
        description: 'file uploaded',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()),
                    url: Schema.String,
                    original_filename: Schema.String,
                    filesize: Schema.Number.check(Schema.isInt()),
                    width: Schema.Number.check(Schema.isInt()),
                    height: Schema.Number.check(Schema.isInt()),
                    thumbnail_width: Schema.Number.check(Schema.isInt()),
                    thumbnail_height: Schema.Number.check(Schema.isInt()),
                    extension: Schema.String,
                    short_url: Schema.String,
                    short_path: Schema.String,
                    retain_hours: Schema.NullOr(Schema.String),
                    human_filesize: Schema.String,
                    dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    thumbnail: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            url: Schema.optionalKey(Schema.String),
                            extension: Schema.optionalKey(Schema.String),
                            width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'upload_id',
                                'url',
                                'extension',
                                'width',
                                'height',
                                'filesize',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                    ),
                    optimized_video: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            url: Schema.optionalKey(Schema.String),
                            extension: Schema.optionalKey(Schema.String),
                            filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            sha1: Schema.optionalKey(Schema.String),
                            original_filename: Schema.optionalKey(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'upload_id',
                                'url',
                                'extension',
                                'filesize',
                                'sha1',
                                'original_filename',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'url',
                        'original_filename',
                        'filesize',
                        'width',
                        'height',
                        'thumbnail_width',
                        'thumbnail_height',
                        'extension',
                        'short_url',
                        'short_path',
                        'retain_hours',
                        'human_filesize',
                        'dominant_color',
                        'thumbnail',
                        'optimized_video',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          upload_type: Schema.Literals([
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
          file: Schema.optionalKey(Schema.instanceOf(File)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['upload_type', 'user_id', 'synchronous', 'file'].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
