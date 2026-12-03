import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const curatedPodcastsHandler = new Hono()
  .get(
    '/curated_podcasts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
    '/curated_podcasts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['SDFKduyJ47r'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
