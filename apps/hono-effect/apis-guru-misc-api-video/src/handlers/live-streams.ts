import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  LiveStreamCreatePayloadSchema,
  LiveStreamThumbnailUploadPayloadSchema,
  LiveStreamUpdatePayloadSchema,
} from '../components'

export const liveStreamsHandler = new Hono()
  .get(
    '/live-streams',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          streamKey: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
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
    '/live-streams',
    sValidator('json', Schema.toStandardSchemaV1(LiveStreamCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/live-streams/:liveStreamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/live-streams/:liveStreamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LiveStreamUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/live-streams/:liveStreamId/thumbnail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(LiveStreamThumbnailUploadPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId/thumbnail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
