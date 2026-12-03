import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CaptionsUpdatePayloadSchema,
  CaptionsUploadPayloadSchema,
  ChaptersUpdatePayloadSchema,
  VideoCreatePayloadSchema,
  VideoThumbnailPickPayloadSchema,
  VideoThumbnailUploadPayloadSchema,
  VideoUpdatePayloadSchema,
  VideoUploadPayloadSchema,
} from '../components'

export const videosHandler = new Hono()
  .get(
    '/videos',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          description: Schema.optionalKey(Schema.String),
          liveStreamId: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.String),
          currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos',
    sValidator('json', Schema.toStandardSchemaV1(VideoCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VideoUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/captions/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    sValidator('form', Schema.toStandardSchemaV1(CaptionsUploadPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/captions/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/captions/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CaptionsUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/chapters/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    sValidator('form', Schema.toStandardSchemaV1(ChaptersUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/chapters/:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/source',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-range': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)),
          ),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(VideoUploadPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/thumbnail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(VideoThumbnailUploadPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/thumbnail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VideoThumbnailPickPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
