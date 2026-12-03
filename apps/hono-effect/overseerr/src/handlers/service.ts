import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const serviceHandler = new Hono()
  .get('/service/radarr', (c) => { throw new Error('Not implemented') })
  .get(
    '/service/radarr/:radarrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/service/sonarr', (c) => { throw new Error('Not implemented') })
  .get(
    '/service/sonarr/:sonarrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sonarrId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr/lookup/:tmdbId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tmdbId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
