import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/indexes', tbValidator('json', IndexCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/indexes/:indexUid',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', UpdateIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/delete-batch',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(Type.Array(Type.String())),
        retrieveVectors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ids: Type.Optional(Type.Array(Type.String())),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/documents',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        primaryKey: Type.Optional(Type.String()),
        csvDelimiter: Type.Optional(Type.String({ default: ',' })),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        primaryKey: Type.Optional(Type.String()),
        csvDelimiter: Type.Optional(Type.String({ default: ',' })),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/delete',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', DocumentDeletionByFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/edit',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', DocumentEditionByFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/fetch',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', BrowseQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents/:documentId',
    tbValidator('param', Type.Object({ indexUid: Type.String(), documentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        retrieveVectors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents/:documentId',
    tbValidator('param', Type.Object({ indexUid: Type.String(), documentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/facet-search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', FacetSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        vector: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        hitsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        attributesToRetrieve: Type.Array(Type.String()),
        retrieveVectors: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        attributesToCrop: Type.Array(Type.String()),
        cropLength: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        attributesToHighlight: Type.Array(Type.String()),
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        distinct: Type.Optional(Type.String()),
        showMatchesPosition: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        showRankingScore: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        showRankingScoreDetails: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        facets: Type.Array(Type.String()),
        highlightPreTag: Type.Optional(Type.String({ default: '<em>' })),
        highlightPostTag: Type.Optional(Type.String({ default: '</em>' })),
        cropMarker: Type.Optional(Type.String({ default: '…' })),
        matchingStrategy: MatchingStrategySchema,
        attributesToSearchOn: Type.Array(Type.String()),
        hybridEmbedder: Type.Optional(Type.String()),
        hybridSemanticRatio: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        rankingScoreThreshold: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        locales: Type.Array(LocaleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', SearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', SettingsUncheckedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/chat',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/chat',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', ChatSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/chat',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', ChatSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/dictionary',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/dictionary',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/dictionary',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/displayed-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/displayed-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/displayed-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/distinct-attribute',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/distinct-attribute',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/distinct-attribute',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/embedders',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/embedders',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'json',
      Type.Record(Type.String(), SettingEmbeddingSettingsSchema, { propertyNames: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/embedders',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'json',
      Type.Record(Type.String(), SettingEmbeddingSettingsSchema, { propertyNames: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/facet-search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/facet-search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/facet-search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/faceting',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/faceting',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', FacetingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/faceting',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', FacetingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/filterable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/filterable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(FilterableAttributesRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/filterable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(FilterableAttributesRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/localized-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/localized-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(LocalizedAttributesRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/localized-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(LocalizedAttributesRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/non-separator-tokens',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/non-separator-tokens',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/non-separator-tokens',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/pagination',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/pagination',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', PaginationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/pagination',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', PaginationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/prefix-search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/prefix-search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', PrefixSearchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/prefix-search',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', PrefixSearchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/proximity-precision',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/proximity-precision',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', ProximityPrecisionViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/proximity-precision',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', ProximityPrecisionViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/ranking-rules',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/ranking-rules',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(RankingRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/ranking-rules',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(RankingRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/searchable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/searchable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/searchable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/separator-tokens',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/separator-tokens',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/separator-tokens',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/sortable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/sortable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/sortable-attributes',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/stop-words',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/stop-words',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/stop-words',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', Type.Array(Type.String(), { uniqueItems: true })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/synonyms',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/synonyms',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'json',
      Type.Record(Type.String(), Type.Array(Type.String()), { propertyNames: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/synonyms',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'json',
      Type.Record(Type.String(), Type.Array(Type.String()), { propertyNames: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/typo-tolerance',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/typo-tolerance',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', TypoSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/typo-tolerance',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', TypoSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/similar',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        attributes_to_retrieve: Type.Array(Type.String()),
        retrieve_vectors: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        filter: Type.Optional(Type.String()),
        show_ranking_score: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        show_ranking_score_details: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        ranking_score_threshold: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        embedder: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/similar',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    tbValidator('json', SimilarQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/stats',
    tbValidator('param', Type.Object({ indexUid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
