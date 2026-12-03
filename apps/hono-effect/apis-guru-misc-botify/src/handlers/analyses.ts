import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { UrlsAggsQueriesSchema, UrlsAggsQuerySchema, UrlsQuerySchema } from '../components'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:username/:project_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          size: Schema.optionalKey(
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
  .get(
    '/analyses/:username/:project_slug/:analysis_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/time',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          frequency: Schema.Literals(['1mn', '5mn', '60mn']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/urls/:list_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          list_type: Schema.Literals(['crawled', 'errors']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/ganalytics/orphan_urls/:medium/:source',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          medium: Schema.Literals(['organic', 'social']),
          source: Schema.Literals([
            'all',
            'aol',
            'ask',
            'baidu',
            'bing',
            'facebook',
            'google',
            'google+',
            'linkedin',
            'naver',
            'pinterest',
            'reddit',
            'tumblr',
            'twitter',
            'yahoo',
            'yandex',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          size: Schema.optionalKey(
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
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/links/percentiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/pagerank/lost',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/report',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/out_of_config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          size: Schema.optionalKey(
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
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/sitemap_only',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          size: Schema.optionalKey(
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
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/domains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          size: Schema.optionalKey(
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
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/subdomains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          size: Schema.optionalKey(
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
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
          page: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          size: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UrlsQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/aggs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UrlsAggsQueriesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          size: Schema.optionalKey(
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
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UrlsQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export/:url_export_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          url_export_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/suggested_filters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'new']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UrlsAggsQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/:url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          url: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
