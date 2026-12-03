import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BrowseQuerySchema,
  ChatSettingsSchema,
  DocumentDeletionByFilterSchema,
  DocumentEditionByFunctionSchema,
  FacetSearchQuerySchema,
  FacetingSettingsSchema,
  FilterableAttributesRuleSchema,
  IndexCreateRequestSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  PaginationSettingsSchema,
  PrefixSearchSettingsSchema,
  ProximityPrecisionViewSchema,
  RankingRuleViewSchema,
  SearchQuerySchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  SimilarQuerySchema,
  TypoSettingsSchema,
  UpdateIndexRequestSchema,
} from '../components'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes',
    sValidator('json', Schema.toStandardSchemaV1(IndexCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateIndexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/delete-batch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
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
          retrieveVectors: Schema.optionalKey(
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
          ids: Schema.optionalKey(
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
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/documents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String),
          csvDelimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(','))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String),
          csvDelimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(','))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/delete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DocumentDeletionByFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DocumentEditionByFunctionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/fetch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BrowseQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, documentId: Schema.String }),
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
          retrieveVectors: Schema.optionalKey(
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
  .delete(
    '/indexes/:indexUid/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, documentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/facet-search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FacetSearchQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          vector: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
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
                  .check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
              ),
            ),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          hitsPerPage: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          attributesToRetrieve: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          retrieveVectors: Schema.String.check(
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
          attributesToCrop: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          cropLength: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          attributesToHighlight: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          distinct: Schema.optionalKey(Schema.String),
          showMatchesPosition: Schema.String.check(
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
          showRankingScore: Schema.String.check(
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
          showRankingScoreDetails: Schema.String.check(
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
          facets: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          highlightPreTag: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('<em>')),
          ),
          highlightPostTag: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('</em>')),
          ),
          cropMarker: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('…'))),
          matchingStrategy: MatchingStrategySchema,
          attributesToSearchOn: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          hybridEmbedder: Schema.optionalKey(Schema.String),
          hybridSemanticRatio: Schema.String.check(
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
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          rankingScoreThreshold: Schema.String.check(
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
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          locales: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(LocaleSchema)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SearchQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SettingsUncheckedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChatSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChatSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FacetingSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FacetingSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(FilterableAttributesRuleSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(FilterableAttributesRuleSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(LocalizedAttributesRuleViewSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(LocalizedAttributesRuleViewSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PaginationSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PaginationSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PrefixSearchSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PrefixSearchSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProximityPrecisionViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProximityPrecisionViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RankingRuleViewSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(RankingRuleViewSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TypoSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TypoSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/similar',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          attributes_to_retrieve: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          retrieve_vectors: Schema.String.check(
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
          filter: Schema.optionalKey(Schema.String),
          show_ranking_score: Schema.String.check(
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
          show_ranking_score_details: Schema.String.check(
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
          ranking_score_threshold: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          embedder: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/similar',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SimilarQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/stats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
