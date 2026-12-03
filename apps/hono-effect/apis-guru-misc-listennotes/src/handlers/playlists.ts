import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.Literals([
            'recent_added_first',
            'oldest_added_first',
            'name_a_to_z',
            'name_z_to_a',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('recent_added_first')))
            .annotate({ jsonSchemaExamples: ['recent_added_first'] }),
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['episode_list', 'podcast_list'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('episode_list')))
            .annotate({ jsonSchemaExamples: ['episode_list'] }),
          last_timestamp_ms: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          sort: Schema.Literals([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('recent_added_first')))
            .annotate({ jsonSchemaExamples: ['recent_added_first'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
