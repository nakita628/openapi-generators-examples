import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PodcastSearchParamsSchema, StationSearchParamsSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/v2/podcasts/categories', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/podcasts/countries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/podcasts/create',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_logo: Schema.instanceOf(File),
          podcast: Schema.Struct({
            author: Schema.optionalKey(Schema.String),
            block: Schema.optionalKey(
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
            categories: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
            copyright: Schema.optionalKey(Schema.String),
            country: Schema.optionalKey(Schema.String),
            description: Schema.String,
            explicit: Schema.optionalKey(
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
            image: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            keywords: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
              ),
            ),
            language: Schema.String,
            link: Schema.optionalKey(Schema.String),
            ownerEmail: Schema.optionalKey(Schema.String),
            ownerName: Schema.optionalKey(Schema.String),
            showType: Schema.optionalKey(Schema.String),
            subtitle: Schema.optionalKey(Schema.String),
            summary: Schema.String,
            title: Schema.String,
          }).annotate({ description: 'Podcast model' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/podcasts/languages', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/podcasts/search',
    sValidator('json', Schema.toStandardSchemaV1(PodcastSearchParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_logo: Schema.optionalKey(Schema.instanceOf(File)),
          podcast: Schema.Struct({
            author: Schema.optionalKey(Schema.String),
            block: Schema.optionalKey(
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
            categories: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
            copyright: Schema.optionalKey(Schema.String),
            country: Schema.optionalKey(Schema.String),
            description: Schema.String,
            explicit: Schema.optionalKey(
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
            image: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            keywords: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
              ),
            ),
            language: Schema.String,
            link: Schema.optionalKey(Schema.String),
            ownerEmail: Schema.optionalKey(Schema.String),
            ownerName: Schema.optionalKey(Schema.String),
            showType: Schema.optionalKey(Schema.String),
            subtitle: Schema.optionalKey(Schema.String),
            summary: Schema.String,
            title: Schema.String,
          }).annotate({ description: 'Podcast model' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/:podcastKey/episodes/create',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episode: Schema.Struct({
            author: Schema.optionalKey(Schema.String),
            block: Schema.optionalKey(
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
            description: Schema.String,
            duration: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            episode: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            episodeType: Schema.optionalKey(Schema.String),
            explicit: Schema.optionalKey(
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
            fileUrl: Schema.optionalKey(Schema.String),
            image: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            link: Schema.optionalKey(Schema.String),
            publishDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            season: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            size: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            subtitle: Schema.optionalKey(Schema.String),
            summary: Schema.String,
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
                Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
              ),
            ),
            title: Schema.String,
          }).annotate({ description: 'PodcastEpisode model' }),
          file_logo: Schema.instanceOf(File),
          file_media: Schema.instanceOf(File),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episode: Schema.Struct({
            author: Schema.optionalKey(Schema.String),
            block: Schema.optionalKey(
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
            description: Schema.String,
            duration: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            episode: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            episodeType: Schema.optionalKey(Schema.String),
            explicit: Schema.optionalKey(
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
            fileUrl: Schema.optionalKey(Schema.String),
            image: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            link: Schema.optionalKey(Schema.String),
            publishDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            season: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            size: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            subtitle: Schema.optionalKey(Schema.String),
            summary: Schema.String,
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
                Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
              ),
            ),
            title: Schema.String,
          }).annotate({ description: 'PodcastEpisode model' }),
          file_logo: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/stations/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/stations/genres', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/stations/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/stations/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
          hitsPerPage: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/stations/search',
    sValidator('json', Schema.toStandardSchemaV1(StationSearchParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
