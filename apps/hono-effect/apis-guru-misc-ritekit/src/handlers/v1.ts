import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/emoji/auto-emojify',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/emoji/suggestions',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/animate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String, type: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/logo',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/quote',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: Schema.String,
          author: Schema.String,
          fontSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          quoteFont: Schema.String,
          quoteFontColor: Schema.String,
          authorFont: Schema.String,
          authorFontColor: Schema.String,
          enableHighlight: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          highlightColor: Schema.String,
          bgType: Schema.String,
          backgroundColor: Schema.String,
          gradientType: Schema.String,
          gradientColor1: Schema.String,
          gradientColor2: Schema.String,
          brandLogo: Schema.String,
          animation: Schema.String,
          showQuoteMark: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/link/cta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/link/short-link',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          cta: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/search/trending',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          green: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          latin: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/auto-hashtag',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          post: Schema.String,
          maxHashtags: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
          hashtagPosition: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('auto')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/hashtag-suggestions',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/history/:hashtag',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hashtag: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/multiple-hashtags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Unknown)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
