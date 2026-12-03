import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BuiltInOperationTypeSchema = Schema.Literals([
  'Increment',
  'Decrement',
  'Add',
  'Remove',
  'AddUnique',
  'IncrementFrom',
  'IncrementSet',
]).annotate({ description: 'How to change the attribute.' })

export type BuiltInOperationType = Schema.Schema.Type<typeof BuiltInOperationTypeSchema>

export const BuiltInOperationValueSchema = Schema.Union([
  Schema.String.annotate({
    description:
      'A string to append or remove for the `Add`, `Remove`, and `AddUnique` operations.',
  }),
  Schema.Number.check(Schema.isInt()).annotate({
    description: 'A number to add, remove, or append, depending on the operation.',
  }),
])

export type BuiltInOperationValue = Schema.Schema.Type<typeof BuiltInOperationValueSchema>

export const BuiltInOperationSchema = Schema.StructWithRest(
  Schema.Struct({ _operation: BuiltInOperationTypeSchema, value: BuiltInOperationValueSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['_operation', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'Update to perform on the attribute.' })

export type BuiltInOperation = Schema.Schema.Type<typeof BuiltInOperationSchema>

export const AttributeToUpdateSchema = Schema.Union([
  Schema.String,
  BuiltInOperationSchema,
]).annotate({ jsonSchemaDeprecated: true })

export type AttributeToUpdate = Schema.Schema.Type<typeof AttributeToUpdateSchema>

export const ErrorBaseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Invalid Application-Id or API-Key'] }),
  ),
}).annotate({ description: 'Error.' })

export type ErrorBase = Schema.Schema.Type<typeof ErrorBaseSchema>

export const ParamsAsStringSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({
  description: 'Search parameters as a URL-encoded query string.',
  jsonSchemaExamples: ['hitsPerPage=2&getRankingInfo=1'],
})

export type ParamsAsString = Schema.Schema.Type<typeof ParamsAsStringSchema>

export const SearchParamsStringSchema = Schema.StructWithRest(
  Schema.Struct({ params: Schema.optionalKey(ParamsAsStringSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['params'].includes(key))))
  .annotate({ description: 'Search parameters as query string.' })

export type SearchParamsString = Schema.Schema.Type<typeof SearchParamsStringSchema>

export const QuerySchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({ description: 'Search query.' })

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const SearchParamsQuerySchema = Schema.StructWithRest(
  Schema.Struct({ query: Schema.optionalKey(QuerySchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['query'].includes(key))))

export type SearchParamsQuery = Schema.Schema.Type<typeof SearchParamsQuerySchema>

export const SimilarQuerySchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({
  description:
    'Keywords to be used instead of the search query to conduct a more broader search.\nUsing the `similarQuery` parameter changes other settings\n- `queryType` is set to `prefixNone`.\n- `removeStopWords` is set to true.\n- `words` is set as the first ranking criterion.\n- All remaining words are treated as `optionalWords`.\nSince the `similarQuery` is supposed to do a broad search, they usually return many results.\nCombine it with `filters` to narrow down the list of results.\n',
  jsonSchemaExamples: ['comedy drama crime Macy Buscemi'],
})

export type SimilarQuery = Schema.Schema.Type<typeof SimilarQuerySchema>

export const FiltersSchema = Schema.String.annotate({
  description:
    "Filter expression to only include items that match the filter criteria in the response.\n\nYou can use these filter expressions:\n\n- **Numeric filters.** `<facet> <op> <number>`, where `<op>` is one of `<`, `<=`, `=`, `!=`, `>`, `>=`.\n- **Ranges.** `<facet>:<lower> TO <upper>`, where `<lower>` and `<upper>` are the lower and upper limits of the range (inclusive).\n- **Facet filters.** `<facet>:<value>`, where `<facet>` is a facet attribute (case-sensitive) and `<value>` a facet value.\n- **Tag filters.** `_tags:<value>` or just `<value>` (case-sensitive).\n- **Boolean filters.** `<facet>: true | false`.\n\nYou can combine filters with `AND`, `OR`, and `NOT` operators with the following restrictions:\n\n- You can only combine filters of the same type with `OR`.\n  **Not supported:** `facet:value OR num > 3`.\n- You can't use `NOT` with combinations of filters.\n  **Not supported:** `NOT(facet:value OR facet:value)`\n- You can't combine conjunctions (`AND`) with `OR`.\n  **Not supported:** `facet:value OR (facet:value AND facet:value)`\n\nUse quotes if the facet attribute name or facet value contains spaces, keywords (`OR`, `AND`, `NOT`), or quotes.\nIf a facet attribute is an array, the filter matches if it matches at least one element of the array.\n\nFor more information, see [Filters](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering).\n",
  jsonSchemaExamples: ['(category:Book OR category:Ebook) AND _tags:published'],
})

export type Filters = Schema.Schema.Type<typeof FiltersSchema>

type FacetFiltersType = readonly FacetFiltersType[] | string

export const FacetFiltersSchema: Schema.Codec<FacetFiltersType, unknown> = Schema.Union([
  Schema.Array(Schema.suspend(() => FacetFiltersSchema)),
  Schema.String,
]).annotate({
  description:
    "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
  jsonSchemaExamples: [[['category:Book', 'category:-Movie'], 'author:John Doe']],
})

export type FacetFilters = Schema.Schema.Type<typeof FacetFiltersSchema>

type OptionalFiltersType = readonly OptionalFiltersType[] | string

export const OptionalFiltersSchema: Schema.Codec<OptionalFiltersType, unknown> = Schema.Union([
  Schema.Array(Schema.suspend(() => OptionalFiltersSchema)),
  Schema.String,
]).annotate({
  description:
    "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
  jsonSchemaExamples: [['category:Book', 'author:John Doe']],
})

export type OptionalFilters = Schema.Schema.Type<typeof OptionalFiltersSchema>

type NumericFiltersType = readonly NumericFiltersType[] | string

export const NumericFiltersSchema: Schema.Codec<NumericFiltersType, unknown> = Schema.Union([
  Schema.Array(Schema.suspend(() => NumericFiltersSchema)),
  Schema.String,
]).annotate({
  description:
    'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
  jsonSchemaExamples: [[['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000']],
})

export type NumericFilters = Schema.Schema.Type<typeof NumericFiltersSchema>

type TagFiltersType = readonly TagFiltersType[] | string

export const TagFiltersSchema: Schema.Codec<TagFiltersType, unknown> = Schema.Union([
  Schema.Array(Schema.suspend(() => TagFiltersSchema)),
  Schema.String,
]).annotate({
  description:
    "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
  jsonSchemaExamples: [[['Book', 'Movie'], 'SciFi']],
})

export type TagFilters = Schema.Schema.Type<typeof TagFiltersSchema>

export const SumOrFiltersScoresSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
})

export type SumOrFiltersScores = Schema.Schema.Type<typeof SumOrFiltersScoresSchema>

export const RestrictSearchableAttributesSchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
    jsonSchemaExamples: [['title', 'author']],
  })

export type RestrictSearchableAttributes = Schema.Schema.Type<
  typeof RestrictSearchableAttributesSchema
>

export const FacetingAfterDistinctSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
})

export type FacetingAfterDistinct = Schema.Schema.Type<typeof FacetingAfterDistinctSchema>

export const PageSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
  .annotate({ description: 'Page of search results to retrieve.' })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const LengthSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1000),
).annotate({ description: 'Number of hits to retrieve (used in combination with `offset`).' })

export type Length = Schema.Schema.Type<typeof LengthSchema>

export const AroundLatLngSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({
  description:
    'Coordinates for the center of a circle, expressed as a comma-separated string of latitude and longitude.\n\nOnly records included within a circle around this central location are included in the results.\nThe radius of the circle is determined by the `aroundRadius` and `minimumAroundRadius` settings.\nThis parameter is ignored if you also specify `insidePolygon` or `insideBoundingBox`.\n',
  jsonSchemaExamples: ['40.71,-74.01'],
})

export type AroundLatLng = Schema.Schema.Type<typeof AroundLatLngSchema>

export const AroundLatLngViaIPSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: "Whether to obtain the coordinates from the request's IP address." })

export type AroundLatLngViaIP = Schema.Schema.Type<typeof AroundLatLngViaIPSchema>

export const AroundRadiusAllSchema = Schema.Literal('all').annotate({
  description: "Return all records with a valid `_geoloc` attribute. Don't filter by distance.",
})

export type AroundRadiusAll = Schema.Schema.Type<typeof AroundRadiusAllSchema>

export const AroundRadiusSchema = Schema.Union([
  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Maximum search radius around a central location in meters.',
  }),
  AroundRadiusAllSchema,
]).annotate({
  description:
    'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
})

export type AroundRadius = Schema.Schema.Type<typeof AroundRadiusSchema>

export const AroundPrecisionFromValueSchema = Schema.Array(
  Schema.Struct({
    from: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
        jsonSchemaExamples: [20],
      }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
      }),
    ),
  }).annotate({
    description: 'Range object with lower and upper values in meters to define custom ranges.',
  }),
)

export type AroundPrecisionFromValue = Schema.Schema.Type<typeof AroundPrecisionFromValueSchema>

export const AroundPrecisionSchema = Schema.Union([
  Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({
      description:
        'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
    }),
  AroundPrecisionFromValueSchema,
]).annotate({
  description:
    'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
})

export type AroundPrecision = Schema.Schema.Type<typeof AroundPrecisionSchema>

export const MinimumAroundRadiusSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description:
    "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
})

export type MinimumAroundRadius = Schema.Schema.Type<typeof MinimumAroundRadiusSchema>

export const InsideBoundingBoxArraySchema = Schema.Array(
  Schema.Array(Schema.Number).check(Schema.isBetweenLength(4, 4)),
).annotate({
  description:
    'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
  jsonSchemaExamples: [
    [
      [47.3165, 4.9665, 47.3424, 5.0201],
      [40.9234, 2.1185, 38.643, 1.9916],
    ],
  ],
})

export type InsideBoundingBoxArray = Schema.Schema.Type<typeof InsideBoundingBoxArraySchema>

export const InsideBoundingBoxSchema = Schema.Union([
  Schema.String,
  Schema.Null,
  InsideBoundingBoxArraySchema,
])

export type InsideBoundingBox = Schema.Schema.Type<typeof InsideBoundingBoxSchema>

export const InsidePolygonSchema = Schema.Array(
  Schema.Array(Schema.Number).check(Schema.isMinLength(6), Schema.isMaxLength(20000)),
).annotate({
  description:
    'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
  jsonSchemaExamples: [
    [
      [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
      [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
    ],
  ],
})

export type InsidePolygon = Schema.Schema.Type<typeof InsidePolygonSchema>

export const SupportedLanguageSchema = Schema.Literals([
  'af',
  'ar',
  'az',
  'bg',
  'bn',
  'ca',
  'cs',
  'cy',
  'da',
  'de',
  'el',
  'en',
  'eo',
  'es',
  'et',
  'eu',
  'fa',
  'fi',
  'fo',
  'fr',
  'ga',
  'gl',
  'he',
  'hi',
  'hu',
  'hy',
  'id',
  'is',
  'it',
  'ja',
  'ka',
  'kk',
  'ko',
  'ku',
  'ky',
  'lt',
  'lv',
  'mi',
  'mn',
  'mr',
  'ms',
  'mt',
  'nb',
  'nl',
  'no',
  'ns',
  'pl',
  'ps',
  'pt',
  'pt-br',
  'qu',
  'ro',
  'ru',
  'sk',
  'sq',
  'sv',
  'sw',
  'ta',
  'te',
  'th',
  'tl',
  'tn',
  'tr',
  'tt',
  'uk',
  'ur',
  'uz',
  'zh',
]).annotate({ description: 'ISO code for a supported language.' })

export type SupportedLanguage = Schema.Schema.Type<typeof SupportedLanguageSchema>

export const NaturalLanguagesSchema = Schema.Array(SupportedLanguageSchema)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
  })

export type NaturalLanguages = Schema.Schema.Type<typeof NaturalLanguagesSchema>

export const RuleContextsSchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
    jsonSchemaExamples: [['mobile']],
  })

export type RuleContexts = Schema.Schema.Type<typeof RuleContextsSchema>

export const PersonalizationImpactSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
  .annotate({
    description:
      'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
  })

export type PersonalizationImpact = Schema.Schema.Type<typeof PersonalizationImpactSchema>

export const UserTokenSchema = Schema.String.annotate({
  description:
    'Unique pseudonymous or anonymous user identifier.\n\nThis helps with analytics and click and conversion events.\nFor more information, see [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken).\n',
  jsonSchemaExamples: ['test-user-123'],
})

export type UserToken = Schema.Schema.Type<typeof UserTokenSchema>

export const GetRankingInfoSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description: 'Whether the search response should include detailed ranking information.',
})

export type GetRankingInfo = Schema.Schema.Type<typeof GetRankingInfoSchema>

export const SynonymsSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({ description: "Whether to take into account an index's synonyms for this search." })

export type Synonyms = Schema.Schema.Type<typeof SynonymsSchema>

export const ClickAnalyticsSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
})

export type ClickAnalytics = Schema.Schema.Type<typeof ClickAnalyticsSchema>

export const AnalyticsSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({ description: 'Whether this search will be included in Analytics.' })

export type Analytics = Schema.Schema.Type<typeof AnalyticsSchema>

export const AnalyticsTagsSchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
  })

export type AnalyticsTags = Schema.Schema.Type<typeof AnalyticsTagsSchema>

export const PercentileComputationSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({
  description: 'Whether to include this search when calculating processing-time percentiles.',
})

export type PercentileComputation = Schema.Schema.Type<typeof PercentileComputationSchema>

export const EnableABTestSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({ description: 'Whether to enable A/B testing for this search.' })

export type EnableABTest = Schema.Schema.Type<typeof EnableABTestSchema>

export const BaseSearchParamsWithoutQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    similarQuery: Schema.optionalKey(SimilarQuerySchema),
    filters: Schema.optionalKey(FiltersSchema),
    facetFilters: Schema.optionalKey(FacetFiltersSchema),
    optionalFilters: Schema.optionalKey(OptionalFiltersSchema),
    numericFilters: Schema.optionalKey(NumericFiltersSchema),
    tagFilters: Schema.optionalKey(TagFiltersSchema),
    sumOrFiltersScores: Schema.optionalKey(SumOrFiltersScoresSchema),
    restrictSearchableAttributes: Schema.optionalKey(RestrictSearchableAttributesSchema),
    facets: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
        jsonSchemaExamples: [['*']],
      }),
    facetingAfterDistinct: Schema.optionalKey(FacetingAfterDistinctSchema),
    page: Schema.optionalKey(PageSchema),
    offset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Position of the first hit to retrieve.',
      }),
    ),
    length: Schema.optionalKey(LengthSchema),
    aroundLatLng: Schema.optionalKey(AroundLatLngSchema),
    aroundLatLngViaIP: Schema.optionalKey(AroundLatLngViaIPSchema),
    aroundRadius: Schema.optionalKey(AroundRadiusSchema),
    aroundPrecision: Schema.optionalKey(AroundPrecisionSchema),
    minimumAroundRadius: Schema.optionalKey(MinimumAroundRadiusSchema),
    insideBoundingBox: Schema.optionalKey(InsideBoundingBoxSchema),
    insidePolygon: Schema.optionalKey(InsidePolygonSchema),
    naturalLanguages: Schema.optionalKey(NaturalLanguagesSchema),
    ruleContexts: Schema.optionalKey(RuleContextsSchema),
    personalizationImpact: Schema.optionalKey(PersonalizationImpactSchema),
    userToken: Schema.optionalKey(UserTokenSchema),
    getRankingInfo: Schema.optionalKey(GetRankingInfoSchema),
    synonyms: Schema.optionalKey(SynonymsSchema),
    clickAnalytics: Schema.optionalKey(ClickAnalyticsSchema),
    analytics: Schema.optionalKey(AnalyticsSchema),
    analyticsTags: Schema.optionalKey(AnalyticsTagsSchema),
    percentileComputation: Schema.optionalKey(PercentileComputationSchema),
    enableABTest: Schema.optionalKey(EnableABTestSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'similarQuery',
        'filters',
        'facetFilters',
        'optionalFilters',
        'numericFilters',
        'tagFilters',
        'sumOrFiltersScores',
        'restrictSearchableAttributes',
        'facets',
        'facetingAfterDistinct',
        'page',
        'offset',
        'length',
        'aroundLatLng',
        'aroundLatLngViaIP',
        'aroundRadius',
        'aroundPrecision',
        'minimumAroundRadius',
        'insideBoundingBox',
        'insidePolygon',
        'naturalLanguages',
        'ruleContexts',
        'personalizationImpact',
        'userToken',
        'getRankingInfo',
        'synonyms',
        'clickAnalytics',
        'analytics',
        'analyticsTags',
        'percentileComputation',
        'enableABTest',
      ].includes(key),
    ),
  ),
)

export type BaseSearchParamsWithoutQuery = Schema.Schema.Type<
  typeof BaseSearchParamsWithoutQuerySchema
>

export const BaseSearchParamsSchema = (() => {
  const M0 = SearchParamsQuerySchema
  const M1 = BaseSearchParamsWithoutQuerySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BaseSearchParams = Schema.Schema.Type<typeof BaseSearchParamsSchema>

export const AttributesToRetrieveSchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed(['*'])))
  .annotate({
    description:
      'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
    jsonSchemaExamples: [['author', 'title', 'content']],
  })

export type AttributesToRetrieve = Schema.Schema.Type<typeof AttributesToRetrieveSchema>

export const RelevancyStrictnessSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
  .annotate({
    description:
      "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
    jsonSchemaExamples: [90],
  })

export type RelevancyStrictness = Schema.Schema.Type<typeof RelevancyStrictnessSchema>

export const AttributesToHighlightSchema = Schema.Array(Schema.String).annotate({
  description:
    'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
  jsonSchemaExamples: [['author', 'title', 'conten', 'content']],
})

export type AttributesToHighlight = Schema.Schema.Type<typeof AttributesToHighlightSchema>

export const AttributesToSnippetSchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
    jsonSchemaExamples: [['content:80', 'description']],
  })

export type AttributesToSnippet = Schema.Schema.Type<typeof AttributesToSnippetSchema>

export const HighlightPreTagSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('<em>')),
).annotate({
  description:
    'HTML tag to insert before the highlighted parts in all highlighted results and snippets.',
})

export type HighlightPreTag = Schema.Schema.Type<typeof HighlightPreTagSchema>

export const HighlightPostTagSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('</em>')),
).annotate({
  description:
    'HTML tag to insert after the highlighted parts in all highlighted results and snippets.',
})

export type HighlightPostTag = Schema.Schema.Type<typeof HighlightPostTagSchema>

export const SnippetEllipsisTextSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('…')),
).annotate({ description: 'String used as an ellipsis indicator when a snippet is truncated.' })

export type SnippetEllipsisText = Schema.Schema.Type<typeof SnippetEllipsisTextSchema>

export const RestrictHighlightAndSnippetArraysSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
})

export type RestrictHighlightAndSnippetArrays = Schema.Schema.Type<
  typeof RestrictHighlightAndSnippetArraysSchema
>

export const HitsPerPageSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(1000),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
  .annotate({ description: 'Number of hits per page.' })

export type HitsPerPage = Schema.Schema.Type<typeof HitsPerPageSchema>

export const MinWordSizefor1TypoSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(4)))
  .annotate({
    description:
      'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
  })

export type MinWordSizefor1Typo = Schema.Schema.Type<typeof MinWordSizefor1TypoSchema>

export const MinWordSizefor2TyposSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(8)))
  .annotate({
    description:
      'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
  })

export type MinWordSizefor2Typos = Schema.Schema.Type<typeof MinWordSizefor2TyposSchema>

export const TypoToleranceEnumSchema = Schema.Literals(['min', 'strict', 'true', 'false']).annotate(
  {
    description:
      '- `min`. Return matches with the lowest number of typos.\n  For example, if you have matches without typos, only include those.\n  But if there are no matches without typos (with 1 typo), include matches with 1 typo (2 typos).\n- `strict`. Return matches with the two lowest numbers of typos.\n  With `strict`, the Typo ranking criterion is applied first in the `ranking` setting.\n',
  },
)

export type TypoToleranceEnum = Schema.Schema.Type<typeof TypoToleranceEnumSchema>

export const TypoToleranceSchema = Schema.Union([
  Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
  }),
  TypoToleranceEnumSchema,
]).annotate({
  description:
    'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
})

export type TypoTolerance = Schema.Schema.Type<typeof TypoToleranceSchema>

export const AllowTyposOnNumericTokensSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({
  description:
    'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
})

export type AllowTyposOnNumericTokens = Schema.Schema.Type<typeof AllowTyposOnNumericTokensSchema>

export const DisableTypoToleranceOnAttributesSchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
    jsonSchemaExamples: [['sku']],
  })

export type DisableTypoToleranceOnAttributes = Schema.Schema.Type<
  typeof DisableTypoToleranceOnAttributesSchema
>

export const BooleanStringSchema = Schema.Literals(['true', 'false'])

export type BooleanString = Schema.Schema.Type<typeof BooleanStringSchema>

export const IgnorePluralsSchema = Schema.Union([
  Schema.Array(SupportedLanguageSchema).annotate({
    description:
      'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
  }),
  BooleanStringSchema,
  Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
  }),
]).annotate({
  description:
    'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
  jsonSchemaExamples: [['ca', 'es']],
})

export type IgnorePlurals = Schema.Schema.Type<typeof IgnorePluralsSchema>

export const RemoveStopWordsSchema = Schema.Union([
  Schema.Array(SupportedLanguageSchema).annotate({
    description:
      'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
  }),
  Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
  }),
]).annotate({
  description:
    'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
  jsonSchemaExamples: [['ca', 'es']],
})

export type RemoveStopWords = Schema.Schema.Type<typeof RemoveStopWordsSchema>

export const QueryLanguagesSchema = Schema.Array(SupportedLanguageSchema)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
    jsonSchemaExamples: [['es']],
  })

export type QueryLanguages = Schema.Schema.Type<typeof QueryLanguagesSchema>

export const DecompoundQuerySchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({
  description:
    "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
})

export type DecompoundQuery = Schema.Schema.Type<typeof DecompoundQuerySchema>

export const EnableRulesSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({ description: 'Whether to enable rules.' })

export type EnableRules = Schema.Schema.Type<typeof EnableRulesSchema>

export const EnablePersonalizationSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Whether to enable Personalization.' })

export type EnablePersonalization = Schema.Schema.Type<typeof EnablePersonalizationSchema>

export const QueryTypeSchema = Schema.Literals(['prefixLast', 'prefixAll', 'prefixNone'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('prefixLast')))
  .annotate({
    description:
      'Determines if and how query words are interpreted as prefixes.\n\nBy default, only the last query word is treated as a prefix (`prefixLast`).\nTo turn off prefix search, use `prefixNone`.\nAvoid `prefixAll`, which treats all query words as prefixes.\nThis might lead to counterintuitive results and makes your search slower.\n\nFor more information, see [Prefix searching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/prefix-searching).\n',
  })

export type QueryType = Schema.Schema.Type<typeof QueryTypeSchema>

export const RemoveWordsIfNoResultsSchema = Schema.Literals([
  'none',
  'lastWords',
  'firstWords',
  'allOptional',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
  .annotate({
    description:
      "Strategy for removing words from the query when it doesn't return any results.\nThis helps to avoid returning empty search results.\n\n- `none`.\n  No words are removed when a query doesn't return results.\n\n- `lastWords`.\n  Treat the last (then second to last, then third to last) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `firstWords`.\n  Treat the first (then second, then third) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `allOptional`.\n  Treat all words as optional.\n\nFor more information, see [Remove words to improve results](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/in-depth/why-use-remove-words-if-no-results).\n",
    jsonSchemaExamples: ['firstWords'],
  })

export type RemoveWordsIfNoResults = Schema.Schema.Type<typeof RemoveWordsIfNoResultsSchema>

export const ModeSchema = Schema.Literals(['neuralSearch', 'keywordSearch'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('keywordSearch')))
  .annotate({
    description:
      'Search mode the index will use to query for results.\n\nThis setting only applies to indices, for which Algolia enabled NeuralSearch for you.\n',
  })

export type Mode = Schema.Schema.Type<typeof ModeSchema>

export const SemanticSearchSchema = Schema.Struct({
  eventSources: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String).annotate({
        description:
          'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
      }),
      Schema.Null,
    ]),
  ),
}).annotate({
  description:
    'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
})

export type SemanticSearch = Schema.Schema.Type<typeof SemanticSearchSchema>

export const AdvancedSyntaxSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
})

export type AdvancedSyntax = Schema.Schema.Type<typeof AdvancedSyntaxSchema>

export const OptionalWordsArraySchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
    jsonSchemaExamples: [['blue', 'iphone case']],
  })

export type OptionalWordsArray = Schema.Schema.Type<typeof OptionalWordsArraySchema>

export const OptionalWordsSchema = Schema.Union([
  Schema.String,
  Schema.Null,
  OptionalWordsArraySchema,
]).annotate({
  description:
    'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
})

export type OptionalWords = Schema.Schema.Type<typeof OptionalWordsSchema>

export const DisableExactOnAttributesSchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
    jsonSchemaExamples: [['description']],
  })

export type DisableExactOnAttributes = Schema.Schema.Type<typeof DisableExactOnAttributesSchema>

export const ExactOnSingleWordQuerySchema = Schema.Literals(['attribute', 'none', 'word'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('attribute')))
  .annotate({
    description:
      'Determines how the [Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes) is computed when the search query has only one word.\n\n- `attribute`.\n  The Exact ranking criterion is 1 if the query word and attribute value are the same.\n  For example, a search for "road" will match the value "road", but not "road trip".\n\n- `none`.\n  The Exact ranking criterion is ignored on single-word searches.\n\n- `word`.\n  The Exact ranking criterion is 1 if the query word is found in the attribute value.\n  The query word must have at least 3 characters and must not be a stop word.\n  Only exact matches will be highlighted,\n  partial and prefix matches won\'t.\n',
  })

export type ExactOnSingleWordQuery = Schema.Schema.Type<typeof ExactOnSingleWordQuerySchema>

export const AlternativesAsExactSchema = Schema.Literals([
  'ignorePlurals',
  'singleWordSynonym',
  'multiWordsSynonym',
  'ignoreConjugations',
])

export type AlternativesAsExact = Schema.Schema.Type<typeof AlternativesAsExactSchema>

export const IndexSettingsAlternativesAsExactSchema = Schema.Array(AlternativesAsExactSchema)
  .pipe(Schema.withDecodingDefault(Effect.succeed(['ignorePlurals', 'singleWordSynonym'])))
  .annotate({
    description:
      'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
  })

export type IndexSettingsAlternativesAsExact = Schema.Schema.Type<
  typeof IndexSettingsAlternativesAsExactSchema
>

export const AdvancedSyntaxFeaturesSchema = Schema.Literals(['exactPhrase', 'excludeWords'])

export type AdvancedSyntaxFeatures = Schema.Schema.Type<typeof AdvancedSyntaxFeaturesSchema>

export const IndexSettingsAdvancedSyntaxFeaturesSchema = Schema.Array(AdvancedSyntaxFeaturesSchema)
  .pipe(Schema.withDecodingDefault(Effect.succeed(['exactPhrase', 'excludeWords'])))
  .annotate({
    description:
      'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
  })

export type IndexSettingsAdvancedSyntaxFeatures = Schema.Schema.Type<
  typeof IndexSettingsAdvancedSyntaxFeaturesSchema
>

export const DistinctSchema = Schema.Union([
  Schema.Boolean.annotate({
    description:
      'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
  }),
  Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
    }),
]).annotate({
  description:
    'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
  jsonSchemaExamples: [1],
})

export type Distinct = Schema.Schema.Type<typeof DistinctSchema>

export const ReplaceSynonymsInHighlightSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
})

export type ReplaceSynonymsInHighlight = Schema.Schema.Type<typeof ReplaceSynonymsInHighlightSchema>

export const MinProximitySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(7),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
  .annotate({
    description:
      'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
  })

export type MinProximity = Schema.Schema.Type<typeof MinProximitySchema>

export const ResponseFieldsSchema = Schema.Array(Schema.String)
  .pipe(Schema.withDecodingDefault(Effect.succeed(['*'])))
  .annotate({
    description:
      "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
  })

export type ResponseFields = Schema.Schema.Type<typeof ResponseFieldsSchema>

export const MaxValuesPerFacetSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isLessThanOrEqualTo(1000),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
  .annotate({ description: 'Maximum number of facet values to return for each facet.' })

export type MaxValuesPerFacet = Schema.Schema.Type<typeof MaxValuesPerFacetSchema>

export const SortFacetValuesBySchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('count')),
).annotate({
  description:
    "Order in which to retrieve facet values.\n- `count`.\n  Facet values are retrieved by decreasing count.\n  The count is the number of matching records containing this facet value.\n- `alpha`.\n  Retrieve facet values alphabetically.\nThis setting doesn't influence how facet values are displayed in your UI (see `renderingContent`).\nFor more information, see [facet value display](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/facet-display/js).\n",
})

export type SortFacetValuesBy = Schema.Schema.Type<typeof SortFacetValuesBySchema>

export const AttributeCriteriaComputedByMinProximitySchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
})

export type AttributeCriteriaComputedByMinProximity = Schema.Schema.Type<
  typeof AttributeCriteriaComputedByMinProximitySchema
>

export const AttributeCriteriaComputedBySchema = Schema.Literals(['minProximity', 'best', 'sum'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('best')))
  .annotate({
    description:
      "Strategy for computing the Attribute ranking criterion.\nThis mainly affects multi-word queries with matches in more than one attribute.\n\nThe `ranking` setting decides whether `best` takes effect.\nWhen Attribute comes after Proximity, which is the default order, the engine always uses the `minProximity` strategy and ignores `best`.\nTo select `best`, move Attribute before Proximity in `ranking`.\nThe `sum` strategy applies in both orders.\n\n- `minProximity`.\n  Pick the best matching attribute from the attributes that form the best proximity score.\n  On an ordered attribute, the match position breaks ties.\n- `best`.\n  Pick the best matching attribute from all attributes that match any query word.\n  On an ordered attribute, the match position breaks ties.\n- `sum`.\n  Add up a score for every query word instead of picking one attribute.\n  Each word's score comes from the attribute it matched, and from its position in that attribute when the attribute is ordered.\n  A query word that matches nothing adds a large penalty.\n  A record with a lower total ranks higher.\n  A record therefore cannot rank high only because one word of a multi-word query matched a top attribute.\n  Use `sum` with short, relevant attributes, and set long-text attributes to unordered.\n",
  })

export type AttributeCriteriaComputedBy = Schema.Schema.Type<
  typeof AttributeCriteriaComputedBySchema
>

export const OrderSchema = Schema.Array(Schema.String).annotate({
  description:
    'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const FacetsSchema = Schema.StructWithRest(
  Schema.Struct({ order: Schema.optionalKey(OrderSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['order'].includes(key))))
  .annotate({ description: 'Order of facet names.' })

export type Facets = Schema.Schema.Type<typeof FacetsSchema>

export const SortRemainingBySchema = Schema.Literals(['count', 'alpha', 'hidden']).annotate({
  description:
    "Order of facet values that aren't explicitly positioned with the `order` setting.\n\n- `count`.\n  Order remaining facet values by decreasing count.\n  The count is the number of matching records containing this facet value.\n\n- `alpha`.\n  Sort facet values alphabetically.\n\n- `hidden`.\n  Don't show facet values that aren't explicitly positioned.\n",
})

export type SortRemainingBy = Schema.Schema.Type<typeof SortRemainingBySchema>

export const HideSchema = Schema.Array(Schema.String).annotate({
  description: 'Hide facet values.',
})

export type Hide = Schema.Schema.Type<typeof HideSchema>

export const ValueSchema = Schema.StructWithRest(
  Schema.Struct({
    order: Schema.optionalKey(OrderSchema),
    sortRemainingBy: Schema.optionalKey(SortRemainingBySchema),
    hide: Schema.optionalKey(HideSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['order', 'sortRemainingBy', 'hide'].includes(key)),
  ),
)

export type Value = Schema.Schema.Type<typeof ValueSchema>

export const ValuesSchema = Schema.Record(Schema.String, ValueSchema).annotate({
  description: 'Order of facet values. One object for each facet.',
})

export type Values = Schema.Schema.Type<typeof ValuesSchema>

export const FacetOrderingSchema = Schema.StructWithRest(
  Schema.Struct({
    facets: Schema.optionalKey(FacetsSchema),
    values: Schema.optionalKey(ValuesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['facets', 'values'].includes(key)),
    ),
  )
  .annotate({ description: 'Order of facet names and facet values in your UI.' })

export type FacetOrdering = Schema.Schema.Type<typeof FacetOrderingSchema>

export const RedirectURLSchema = Schema.StructWithRest(
  Schema.Struct({ url: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ description: 'The redirect rule container.' })

export type RedirectURL = Schema.Schema.Type<typeof RedirectURLSchema>

export const BannerImageUrlSchema = Schema.StructWithRest(
  Schema.Struct({ url: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ description: 'URL for an image to show inside a banner.' })

export type BannerImageUrl = Schema.Schema.Type<typeof BannerImageUrlSchema>

export const BannerImageSchema = Schema.StructWithRest(
  Schema.Struct({
    urls: Schema.optionalKey(Schema.Array(BannerImageUrlSchema)),
    title: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['urls', 'title'].includes(key)),
    ),
  )
  .annotate({ description: 'Image to show inside a banner.' })

export type BannerImage = Schema.Schema.Type<typeof BannerImageSchema>

export const BannerLinkSchema = Schema.StructWithRest(
  Schema.Struct({ url: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ description: 'Link for a banner defined in the Merchandising Studio.' })

export type BannerLink = Schema.Schema.Type<typeof BannerLinkSchema>

export const BannerSchema = Schema.StructWithRest(
  Schema.Struct({
    image: Schema.optionalKey(BannerImageSchema),
    link: Schema.optionalKey(BannerLinkSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['image', 'link'].includes(key)),
    ),
  )
  .annotate({ description: 'Banner with image and link to redirect users.' })

export type Banner = Schema.Schema.Type<typeof BannerSchema>

export const BannersSchema = Schema.Array(BannerSchema).annotate({
  description: 'Banners defined in the Merchandising Studio for a given search.',
})

export type Banners = Schema.Schema.Type<typeof BannersSchema>

export const ResultCardSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to show the Result Card for the current search.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))
  .annotate({ description: 'Agent Studio Result Card to display for a given search.' })

export type ResultCard = Schema.Schema.Type<typeof ResultCardSchema>

export const WidgetsSchema = Schema.StructWithRest(
  Schema.Struct({
    banners: Schema.optionalKey(BannersSchema),
    resultCard: Schema.optionalKey(ResultCardSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['banners', 'resultCard'].includes(key)),
    ),
  )
  .annotate({
    description: 'Widgets returned from any rules that are applied to the current search.',
  })

export type Widgets = Schema.Schema.Type<typeof WidgetsSchema>

export const RenderingContentSchema = Schema.StructWithRest(
  Schema.Struct({
    facetOrdering: Schema.optionalKey(FacetOrderingSchema),
    redirect: Schema.optionalKey(RedirectURLSchema),
    widgets: Schema.optionalKey(WidgetsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['facetOrdering', 'redirect', 'widgets'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
  })

export type RenderingContent = Schema.Schema.Type<typeof RenderingContentSchema>

export const EnableReRankingSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({
  description:
    'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
})

export type EnableReRanking = Schema.Schema.Type<typeof EnableReRankingSchema>

type ReRankingApplyFilterType = readonly ReRankingApplyFilterType[] | string

export const ReRankingApplyFilterSchema: Schema.Codec<ReRankingApplyFilterType, unknown> =
  Schema.Union([
    Schema.Array(Schema.suspend(() => ReRankingApplyFilterSchema)),
    Schema.String,
  ]).annotate({
    description:
      'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
  })

export type ReRankingApplyFilter = Schema.Schema.Type<typeof ReRankingApplyFilterSchema>

export const IndexSettingsAsSearchParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    attributesToRetrieve: Schema.optionalKey(AttributesToRetrieveSchema),
    ranking: Schema.Array(Schema.String)
      .pipe(
        Schema.withDecodingDefault(
          Effect.succeed([
            'typo',
            'geo',
            'words',
            'filters',
            'proximity',
            'attribute',
            'exact',
            'custom',
          ]),
        ),
      )
      .annotate({
        description:
          'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
      }),
    relevancyStrictness: Schema.optionalKey(RelevancyStrictnessSchema),
    attributesToHighlight: Schema.optionalKey(AttributesToHighlightSchema),
    attributesToSnippet: Schema.optionalKey(AttributesToSnippetSchema),
    highlightPreTag: Schema.optionalKey(HighlightPreTagSchema),
    highlightPostTag: Schema.optionalKey(HighlightPostTagSchema),
    snippetEllipsisText: Schema.optionalKey(SnippetEllipsisTextSchema),
    restrictHighlightAndSnippetArrays: Schema.optionalKey(RestrictHighlightAndSnippetArraysSchema),
    hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
    minWordSizefor1Typo: Schema.optionalKey(MinWordSizefor1TypoSchema),
    minWordSizefor2Typos: Schema.optionalKey(MinWordSizefor2TyposSchema),
    typoTolerance: Schema.optionalKey(TypoToleranceSchema),
    allowTyposOnNumericTokens: Schema.optionalKey(AllowTyposOnNumericTokensSchema),
    disableTypoToleranceOnAttributes: Schema.optionalKey(DisableTypoToleranceOnAttributesSchema),
    ignorePlurals: Schema.optionalKey(IgnorePluralsSchema),
    removeStopWords: Schema.optionalKey(RemoveStopWordsSchema),
    queryLanguages: Schema.optionalKey(QueryLanguagesSchema),
    decompoundQuery: Schema.optionalKey(DecompoundQuerySchema),
    enableRules: Schema.optionalKey(EnableRulesSchema),
    enablePersonalization: Schema.optionalKey(EnablePersonalizationSchema),
    queryType: Schema.optionalKey(QueryTypeSchema),
    removeWordsIfNoResults: Schema.optionalKey(RemoveWordsIfNoResultsSchema),
    mode: Schema.optionalKey(ModeSchema),
    semanticSearch: Schema.optionalKey(SemanticSearchSchema),
    advancedSyntax: Schema.optionalKey(AdvancedSyntaxSchema),
    optionalWords: Schema.optionalKey(OptionalWordsSchema),
    disableExactOnAttributes: Schema.optionalKey(DisableExactOnAttributesSchema),
    exactOnSingleWordQuery: Schema.optionalKey(ExactOnSingleWordQuerySchema),
    alternativesAsExact: Schema.optionalKey(IndexSettingsAlternativesAsExactSchema),
    advancedSyntaxFeatures: Schema.optionalKey(IndexSettingsAdvancedSyntaxFeaturesSchema),
    distinct: Schema.optionalKey(DistinctSchema),
    replaceSynonymsInHighlight: Schema.optionalKey(ReplaceSynonymsInHighlightSchema),
    minProximity: Schema.optionalKey(MinProximitySchema),
    responseFields: Schema.optionalKey(ResponseFieldsSchema),
    maxValuesPerFacet: Schema.optionalKey(MaxValuesPerFacetSchema),
    sortFacetValuesBy: Schema.optionalKey(SortFacetValuesBySchema),
    attributeCriteriaComputedByMinProximity: Schema.optionalKey(
      AttributeCriteriaComputedByMinProximitySchema,
    ),
    attributeCriteriaComputedBy: Schema.optionalKey(AttributeCriteriaComputedBySchema),
    renderingContent: Schema.optionalKey(RenderingContentSchema),
    enableReRanking: Schema.optionalKey(EnableReRankingSchema),
    reRankingApplyFilter: Schema.optionalKey(
      Schema.Union([ReRankingApplyFilterSchema, Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'attributesToRetrieve',
        'ranking',
        'relevancyStrictness',
        'attributesToHighlight',
        'attributesToSnippet',
        'highlightPreTag',
        'highlightPostTag',
        'snippetEllipsisText',
        'restrictHighlightAndSnippetArrays',
        'hitsPerPage',
        'minWordSizefor1Typo',
        'minWordSizefor2Typos',
        'typoTolerance',
        'allowTyposOnNumericTokens',
        'disableTypoToleranceOnAttributes',
        'ignorePlurals',
        'removeStopWords',
        'queryLanguages',
        'decompoundQuery',
        'enableRules',
        'enablePersonalization',
        'queryType',
        'removeWordsIfNoResults',
        'mode',
        'semanticSearch',
        'advancedSyntax',
        'optionalWords',
        'disableExactOnAttributes',
        'exactOnSingleWordQuery',
        'alternativesAsExact',
        'advancedSyntaxFeatures',
        'distinct',
        'replaceSynonymsInHighlight',
        'minProximity',
        'responseFields',
        'maxValuesPerFacet',
        'sortFacetValuesBy',
        'attributeCriteriaComputedByMinProximity',
        'attributeCriteriaComputedBy',
        'renderingContent',
        'enableReRanking',
        'reRankingApplyFilter',
      ].includes(key),
    ),
  ),
)

export type IndexSettingsAsSearchParams = Schema.Schema.Type<
  typeof IndexSettingsAsSearchParamsSchema
>

export const AllowReRankingOnPersonalizationSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
})

export type AllowReRankingOnPersonalization = Schema.Schema.Type<
  typeof AllowReRankingOnPersonalizationSchema
>

export const SearchParamsAllowReRankingSchema = Schema.StructWithRest(
  Schema.Struct({
    allowReRankingOnPersonalization: Schema.optionalKey(AllowReRankingOnPersonalizationSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['allowReRankingOnPersonalization'].includes(key)),
  ),
)

export type SearchParamsAllowReRanking = Schema.Schema.Type<typeof SearchParamsAllowReRankingSchema>

export const SearchParamsObjectSchema = (() => {
  const M0 = BaseSearchParamsSchema
  const M1 = IndexSettingsAsSearchParamsSchema
  const M2 = SearchParamsAllowReRankingSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'Each parameter value, including the `query` must not be larger than 512 bytes.',
})

export type SearchParamsObject = Schema.Schema.Type<typeof SearchParamsObjectSchema>

export const SearchParamsSchema = Schema.Union([SearchParamsStringSchema, SearchParamsObjectSchema])

export type SearchParams = Schema.Schema.Type<typeof SearchParamsSchema>

export const ProcessingTimeMSSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Time the server took to process the request, in milliseconds.',
  jsonSchemaExamples: [20],
})

export type ProcessingTimeMS = Schema.Schema.Type<typeof ProcessingTimeMSSchema>

export const RedirectRuleIndexMetadataSchema = Schema.Struct({
  source: Schema.String.annotate({ description: 'Source index for the redirect rule.' }),
  dest: Schema.String.annotate({ description: 'Destination index for the redirect rule.' }),
  reason: Schema.String.annotate({ description: 'Reason for the redirect rule.' }),
  succeed: Schema.Boolean.annotate({ description: 'Redirect rule status.' }),
  data: Schema.Struct({ ruleObjectID: Schema.String }).annotate({
    description: 'Redirect rule data.',
  }),
})

export type RedirectRuleIndexMetadata = Schema.Schema.Type<typeof RedirectRuleIndexMetadataSchema>

export const UserDataSchema = Schema.Unknown.pipe(
  Schema.withDecodingDefault(Effect.succeed({})),
).annotate({
  description: 'An object with custom data.\n\nYou can store up to 32kB as custom data.\n',
  jsonSchemaExamples: [{ settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' }],
})

export type UserData = Schema.Schema.Type<typeof UserDataSchema>

export const BaseSearchResponseSchema = Schema.Struct({
  abTestID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A/B test ID. This is only included in the response for indices that are part of an A/B test.',
    }),
  ),
  abTestVariantID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Variant ID. This is only included in the response for indices that are part of an A/B test.',
    }),
  ),
  aroundLatLng: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(-?\d+(\.\d+)?),\s*(-?\d+(\.\d+)?)$/)).annotate({
      description: 'Computed geographical location.',
      jsonSchemaExamples: ['40.71,-74.01'],
    }),
  ),
  automaticRadius: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Distance from a central coordinate provided by `aroundLatLng`.',
    }),
  ),
  exhaustive: Schema.optionalKey(
    Schema.Struct({
      facetsCount: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the facet count is exhaustive (`true`) or approximate (`false`). See the [related discussion](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
        }),
      ),
      facetValues: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'The value is `false` if not all facet values are retrieved.',
        }),
      ),
      nbHits: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the `nbHits` is exhaustive (`true`) or approximate (`false`). When the query takes more than 50ms to be processed, the engine makes an approximation. This can happen when using complex filters on millions of records, when typo-tolerance was not exhaustive, or when enough hits have been retrieved (for example, after the engine finds 10,000 exact matches). `nbHits` is reported as non-exhaustive whenever an approximation is made, even if the approximation didn’t, in the end, impact the exhaustivity of the query.',
        }),
      ),
      rulesMatch: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Rules matching exhaustivity. The value is `false` if rules were enable for this query, and could not be fully processed due a timeout. This is generally caused by the number of alternatives (such as typos) which is too large.',
        }),
      ),
      typo: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the typo search was exhaustive (`true`) or approximate (`false`). An approximation is done when the typo search query part takes more than 10% of the query budget (ie. 5ms by default) to be processed (this can happen when a lot of typo alternatives exist for the query). This field will not be included when typo-tolerance is entirely disabled.',
        }),
      ),
    }).annotate({
      description:
        'Whether certain properties of the search response are calculated exhaustive (exact) or approximated.',
    }),
  ),
  appliedRules: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'Rules applied to the query.' }),
  ),
  exhaustiveFacetsCount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'See the `facetsCount` field of the `exhaustive` object in the response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  exhaustiveNbHits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'See the `nbHits` field of the `exhaustive` object in the response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  exhaustiveTypo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'See the `typo` field of the `exhaustive` object in the response.',
      jsonSchemaDeprecated: true,
    }),
  ),
  facets: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
    ).annotate({
      description: 'Facet counts.',
      jsonSchemaExamples: [{ category: { food: 1, tech: 42 } }],
    }),
  ),
  facets_stats: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        min: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Minimum value in the results.' }),
        ),
        max: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Maximum value in the results.' }),
        ),
        avg: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Average facet value in the results.' }),
        ),
        sum: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Sum of all values in the results.' }),
        ),
      }),
    ).annotate({ description: 'Statistics for numerical facets.' }),
  ),
  index: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Index name used for the query.',
      jsonSchemaExamples: ['indexName'],
    }),
  ),
  indexUsed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Index name used for the query. During A/B testing, the targeted index isn't always the index used by the query.",
      jsonSchemaExamples: ['indexNameAlt'],
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Warnings about the query.' })),
  nbSortedHits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of hits selected and sorted by the relevant sort algorithm.',
      jsonSchemaExamples: [20],
    }),
  ),
  parsedQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Post-[normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/#what-does-normalization-mean) query string that will be searched.',
      jsonSchemaExamples: ['george clo'],
    }),
  ),
  processingTimeMS: Schema.optionalKey(ProcessingTimeMSSchema),
  processingTimingsMS: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Experimental. List of processing steps and their times, in milliseconds. You can use this list to investigate performance issues.',
    }),
  ),
  queryAfterRemoval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Markup text indicating which parts of the original query have been removed to retrieve a non-empty result set.',
    }),
  ),
  redirect: Schema.optionalKey(
    Schema.Struct({
      index: Schema.optionalKey(Schema.Array(RedirectRuleIndexMetadataSchema)),
    }).annotate({
      description:
        '[Redirect results to a URL](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/redirects), this this parameter is for internal use only.\n',
    }),
  ),
  renderingContent: Schema.optionalKey(RenderingContentSchema),
  serverTimeMS: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time the server took to process the request, in milliseconds.',
      jsonSchemaExamples: [20],
    }),
  ),
  serverUsed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Host name of the server that processed the request.',
      jsonSchemaExamples: ['c2-uk-3.algolia.net'],
    }),
  ),
  userData: Schema.optionalKey(UserDataSchema),
  queryID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the query. This is used for [click analytics](https://www.algolia.com/doc/guides/analytics/click-analytics).',
      jsonSchemaExamples: ['a00dbc80a8d13c4565a442e7e2dca80a'],
    }),
  ),
  _automaticInsights: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether automatic events collection is enabled for the application.',
    }),
  ),
})

export type BaseSearchResponse = Schema.Schema.Type<typeof BaseSearchResponseSchema>

export const NbHitsSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of results (hits).',
  jsonSchemaExamples: [20],
})

export type NbHits = Schema.Schema.Type<typeof NbHitsSchema>

export const NbPagesSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of pages of results.',
  jsonSchemaExamples: [1],
})

export type NbPages = Schema.Schema.Type<typeof NbPagesSchema>

export const SearchPaginationSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(PageSchema),
    nbHits: Schema.optionalKey(NbHitsSchema),
    nbPages: Schema.optionalKey(NbPagesSchema),
    hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['page', 'nbHits', 'nbPages', 'hitsPerPage'].includes(key)),
  ),
)

export type SearchPagination = Schema.Schema.Type<typeof SearchPaginationSchema>

export const ObjectIDSchema = Schema.String.annotate({
  description: 'Unique record identifier.',
  jsonSchemaExamples: ['test-record-123'],
})

export type ObjectID = Schema.Schema.Type<typeof ObjectIDSchema>

export const HighlightedValueSchema = Schema.String.annotate({
  description: 'Highlighted attribute value, including HTML tags.',
  jsonSchemaExamples: ['<em>George</em> <em>Clo</em>oney'],
})

export type HighlightedValue = Schema.Schema.Type<typeof HighlightedValueSchema>

export const MatchLevelSchema = Schema.Literals(['none', 'partial', 'full']).annotate({
  description: 'Whether the whole query string matches or only a part.',
})

export type MatchLevel = Schema.Schema.Type<typeof MatchLevelSchema>

export const HighlightResultOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    value: HighlightedValueSchema,
    matchLevel: MatchLevelSchema,
    matchedWords: Schema.Array(Schema.String).annotate({
      description: 'List of matched words from the search query.',
      jsonSchemaExamples: [['action']],
    }),
    fullyHighlighted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the entire attribute value is highlighted.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['value', 'matchLevel', 'matchedWords', 'fullyHighlighted'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Surround words that match the query with HTML tags for highlighting.' })

export type HighlightResultOption = Schema.Schema.Type<typeof HighlightResultOptionSchema>

type HighlightResultMapType = { [key: string]: Schema.Schema.Type<typeof HighlightResultSchema> }

export const HighlightResultMapSchema: Schema.Codec<HighlightResultMapType, unknown> =
  Schema.Record(
    Schema.String,
    Schema.suspend(() => HighlightResultSchema),
  ).annotate({
    description: 'Surround words that match the query with HTML tags for highlighting.',
  })

export type HighlightResultMap = Schema.Schema.Type<typeof HighlightResultMapSchema>

type HighlightResultType =
  | Schema.Schema.Type<typeof HighlightResultOptionSchema>
  | Schema.Schema.Type<typeof HighlightResultMapSchema>
  | Schema.Schema.Type<typeof HighlightResultArraySchema>

export const HighlightResultSchema: Schema.Codec<HighlightResultType, unknown> = Schema.Union([
  HighlightResultOptionSchema,
  Schema.suspend(() => HighlightResultMapSchema),
  Schema.suspend(() => HighlightResultArraySchema),
])

export type HighlightResult = Schema.Schema.Type<typeof HighlightResultSchema>

type HighlightResultArrayType = readonly Schema.Schema.Type<typeof HighlightResultSchema>[]

export const HighlightResultArraySchema: Schema.Codec<HighlightResultArrayType, unknown> =
  Schema.Array(Schema.suspend(() => HighlightResultSchema)).annotate({
    description: 'Surround words that match the query with HTML tags for highlighting.',
  })

export type HighlightResultArray = Schema.Schema.Type<typeof HighlightResultArraySchema>

export const SnippetResultOptionSchema = Schema.StructWithRest(
  Schema.Struct({ value: HighlightedValueSchema, matchLevel: MatchLevelSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'matchLevel'].includes(key)),
    ),
  )
  .annotate({ description: 'Snippets that show the context around a matching search query.' })

export type SnippetResultOption = Schema.Schema.Type<typeof SnippetResultOptionSchema>

type SnippetResultMapType = { [key: string]: Schema.Schema.Type<typeof SnippetResultSchema> }

export const SnippetResultMapSchema: Schema.Codec<SnippetResultMapType, unknown> = Schema.Record(
  Schema.String,
  Schema.suspend(() => SnippetResultSchema),
).annotate({ description: 'Snippets that show the context around a matching search query.' })

export type SnippetResultMap = Schema.Schema.Type<typeof SnippetResultMapSchema>

type SnippetResultType =
  | Schema.Schema.Type<typeof SnippetResultOptionSchema>
  | Schema.Schema.Type<typeof SnippetResultMapSchema>
  | Schema.Schema.Type<typeof SnippetResultArraySchema>

export const SnippetResultSchema: Schema.Codec<SnippetResultType, unknown> = Schema.Union([
  SnippetResultOptionSchema,
  Schema.suspend(() => SnippetResultMapSchema),
  Schema.suspend(() => SnippetResultArraySchema),
])

export type SnippetResult = Schema.Schema.Type<typeof SnippetResultSchema>

type SnippetResultArrayType = readonly Schema.Schema.Type<typeof SnippetResultSchema>[]

export const SnippetResultArraySchema: Schema.Codec<SnippetResultArrayType, unknown> = Schema.Array(
  Schema.suspend(() => SnippetResultSchema),
).annotate({ description: 'Snippets that show the context around a matching search query.' })

export type SnippetResultArray = Schema.Schema.Type<typeof SnippetResultArraySchema>

export const MatchedGeoLocationSchema = Schema.Struct({
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude of the matched location.' }),
  ),
  lng: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude of the matched location.' }),
  ),
  distance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Distance between the matched location and the search location (in meters).',
    }),
  ),
})

export type MatchedGeoLocation = Schema.Schema.Type<typeof MatchedGeoLocationSchema>

export const PersonalizationSchema = Schema.Struct({
  filtersScore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The score of the filters.' }),
  ),
  rankingScore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The score of the ranking.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The score of the event.' }),
  ),
})

export type Personalization = Schema.Schema.Type<typeof PersonalizationSchema>

export const RankingInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    filters: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Whether a filter matched the query.',
      }),
    ),
    firstMatchedWord: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ).annotate({
      description:
        'Position of the first matched word in the best matching attribute of the record.',
    }),
    geoDistance: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Distance between the geo location in the search query and the best matching geo location in the record, divided by the geo precision (in meters).',
    }),
    geoPrecision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Precision used when computing the geo distance, in meters.',
      }),
    ),
    matchedGeoLocation: Schema.optionalKey(MatchedGeoLocationSchema),
    personalization: Schema.optionalKey(PersonalizationSchema),
    nbExactWords: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Number of exactly matched words.',
    }),
    nbTypos: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Number of typos encountered when matching the record.',
    }),
    promoted: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the record was promoted by a rule.' }),
    ),
    proximityDistance: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Number of words between multiple matches in the query plus 1. For single word queries, `proximityDistance` is 0.',
      }),
    ),
    userScore: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Overall ranking of the record, expressed as a single integer. This attribute is internal.',
    }),
    words: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Number of matched words.',
      }),
    ),
    promotedByReRanking: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the record is re-ranked.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'filters',
          'firstMatchedWord',
          'geoDistance',
          'geoPrecision',
          'matchedGeoLocation',
          'personalization',
          'nbExactWords',
          'nbTypos',
          'promoted',
          'proximityDistance',
          'userScore',
          'words',
          'promotedByReRanking',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: "Object with detailed information about the record's ranking." })

export type RankingInfo = Schema.Schema.Type<typeof RankingInfoSchema>

export const DistinctSeqIDSchema = Schema.Number.check(Schema.isInt())

export type DistinctSeqID = Schema.Schema.Type<typeof DistinctSeqIDSchema>

export const HitSchema = Schema.Struct({
  objectID: ObjectIDSchema,
  _highlightResult: Schema.optionalKey(HighlightResultMapSchema),
  _snippetResult: Schema.optionalKey(SnippetResultMapSchema),
  _rankingInfo: Schema.optionalKey(RankingInfoSchema),
  _distinctSeqID: Schema.optionalKey(DistinctSeqIDSchema),
}).annotate({
  description:
    'Search result.\n\nA hit is a record from your index, augmented with special attributes for highlighting, snippeting, and ranking.\n',
})

export type Hit = Schema.Schema.Type<typeof HitSchema>

export const QueryCategorizationTypeSchema = Schema.Literals([
  'narrow',
  'broad',
  'ambiguous',
  'none',
]).annotate({ description: 'Classification of the query scope.' })

export type QueryCategorizationType = Schema.Schema.Type<typeof QueryCategorizationTypeSchema>

export const CategoryPredictionBinSchema = Schema.Literals([
  'certain',
  'very high',
  'high',
  'low',
  'very low',
]).annotate({ description: 'Confidence level of the category prediction.' })

export type CategoryPredictionBin = Schema.Schema.Type<typeof CategoryPredictionBinSchema>

export const HierarchyPathEntrySchema = Schema.Struct({
  facetName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Facet attribute name at this hierarchy level, for example, `categories.lvl0`.',
    }),
  ),
  facetValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Facet value at this level of the category hierarchy.' }),
  ),
  depth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Depth level in the category hierarchy, starting at 0.',
    }),
  ),
})

export type HierarchyPathEntry = Schema.Schema.Type<typeof HierarchyPathEntrySchema>

export const CategoryPredictionSchema = Schema.Struct({
  bin: Schema.optionalKey(CategoryPredictionBinSchema),
  hierarchyPath: Schema.optionalKey(
    Schema.Array(HierarchyPathEntrySchema).annotate({
      description: 'Ordered list of category levels from root to the predicted category.',
    }),
  ),
})

export type CategoryPrediction = Schema.Schema.Type<typeof CategoryPredictionSchema>

export const AutoFilteringFilterEntrySchema = Schema.Union([
  Schema.String,
  Schema.Array(Schema.String),
])

export type AutoFilteringFilterEntry = Schema.Schema.Type<typeof AutoFilteringFilterEntrySchema>

export const AutoFilteringResultSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether automatic filtering was applied to this query.',
    }),
  ),
  maxDepth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum category hierarchy depth used for filtering.',
    }),
  ),
  facetFilters: Schema.optionalKey(
    Schema.Array(AutoFilteringFilterEntrySchema).annotate({
      description: 'Facet filters automatically applied to the query.',
    }),
  ),
  optionalFilters: Schema.optionalKey(
    Schema.Array(AutoFilteringFilterEntrySchema).annotate({
      description: 'Optional filters automatically applied to boost relevant categories.',
    }),
  ),
}).annotate({ description: 'Result of automatic filtering applied by Query Categorization.' })

export type AutoFilteringResult = Schema.Schema.Type<typeof AutoFilteringResultSchema>

export const QueryCategorizationSchema = Schema.Struct({
  normalizedQuery: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Processed and normalized version of the original search query.',
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of times this normalized query was observed during the training window.',
    }),
  ),
  type: Schema.optionalKey(QueryCategorizationTypeSchema),
  categories: Schema.optionalKey(
    Schema.Array(CategoryPredictionSchema).annotate({
      description: 'List of category predictions with confidence levels.',
    }),
  ),
  autofiltering: Schema.optionalKey(AutoFilteringResultSchema),
}).annotate({
  description:
    'Query Categorization prediction returned by the AI model.\nThis field is empty when the model cannot categorize the query.\nSee [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/).\n',
})

export type QueryCategorization = Schema.Schema.Type<typeof QueryCategorizationSchema>

export const ResponseExtensionsSchema = Schema.Struct({
  queryCategorization: Schema.optionalKey(QueryCategorizationSchema),
}).annotate({
  description:
    'AI-generated metadata returned alongside search results.\nPresent when Algolia AI features such as [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) are enabled.\n',
})

export type ResponseExtensions = Schema.Schema.Type<typeof ResponseExtensionsSchema>

export const SearchHitsSchema = Schema.Struct({
  hits: Schema.Array(HitSchema).annotate({
    description:
      'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
  }),
  query: Schema.optionalKey(QuerySchema),
  params: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL-encoded string of all search parameters.',
      jsonSchemaExamples: ['query=a&hitsPerPage=20'],
    }),
  ),
  extensions: Schema.optionalKey(ResponseExtensionsSchema),
})

export type SearchHits = Schema.Schema.Type<typeof SearchHitsSchema>

export const SearchResponseSchema = (() => {
  const M0 = BaseSearchResponseSchema
  const M1 = SearchPaginationSchema
  const M2 = SearchHitsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const IndexNameSchema = Schema.String.annotate({
  description: 'Index name (case-sensitive).',
  jsonSchemaExamples: ['products'],
})

export type IndexName = Schema.Schema.Type<typeof IndexNameSchema>

export const SearchTypeDefaultSchema = Schema.Literal('default')
  .pipe(Schema.withDecodingDefault(Effect.succeed('default')))
  .annotate({
    description:
      '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
  })

export type SearchTypeDefault = Schema.Schema.Type<typeof SearchTypeDefaultSchema>

export const SearchExtensionsQueryCategorizationSchema = Schema.Struct({
  enableCategoriesRetrieval: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether to retrieve category predictions in the response `extensions.queryCategorization` field.',
  }),
  enableAutoFiltering: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether to automatically apply category-based filters and boosts to search results.',
  }),
}).annotate({
  description:
    'Parameters for the [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) AI feature.',
})

export type SearchExtensionsQueryCategorization = Schema.Schema.Type<
  typeof SearchExtensionsQueryCategorizationSchema
>

export const SearchExtensionsSchema = Schema.Struct({
  queryCategorization: Schema.optionalKey(SearchExtensionsQueryCategorizationSchema),
}).annotate({
  description:
    'Additional parameters for Algolia AI features.\nUsed to enable [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) and other AI-powered capabilities.\n',
})

export type SearchExtensions = Schema.Schema.Type<typeof SearchExtensionsSchema>

export const SearchForHitsOptionsSchema = Schema.Struct({
  indexName: IndexNameSchema,
  type: Schema.optionalKey(SearchTypeDefaultSchema),
  extensions: Schema.optionalKey(SearchExtensionsSchema),
})

export type SearchForHitsOptions = Schema.Schema.Type<typeof SearchForHitsOptionsSchema>

export const SearchForHitsSchema = (() => {
  const M0 = SearchParamsSchema
  const M1 = SearchForHitsOptionsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SearchForHits = Schema.Schema.Type<typeof SearchForHitsSchema>

export const FacetQuerySchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({
  description: "Text to search inside the facet's values.",
  jsonSchemaExamples: ['george'],
})

export type FacetQuery = Schema.Schema.Type<typeof FacetQuerySchema>

export const MaxFacetHitsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isLessThanOrEqualTo(100),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
  .annotate({
    description:
      'Maximum number of facet values to return when [searching for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).',
  })

export type MaxFacetHits = Schema.Schema.Type<typeof MaxFacetHitsSchema>

export const SearchTypeFacetSchema = Schema.Literal('facet')
  .pipe(Schema.withDecodingDefault(Effect.succeed('facet')))
  .annotate({
    description:
      '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
  })

export type SearchTypeFacet = Schema.Schema.Type<typeof SearchTypeFacetSchema>

export const SearchForFacetsOptionsSchema = Schema.Struct({
  facet: Schema.String.annotate({ description: 'Facet name.' }),
  indexName: IndexNameSchema,
  facetQuery: Schema.optionalKey(FacetQuerySchema),
  maxFacetHits: Schema.optionalKey(MaxFacetHitsSchema),
  type: SearchTypeFacetSchema,
})

export type SearchForFacetsOptions = Schema.Schema.Type<typeof SearchForFacetsOptionsSchema>

export const SearchForFacetsSchema = (() => {
  const M0 = SearchParamsSchema
  const M1 = SearchForFacetsOptionsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SearchForFacets = Schema.Schema.Type<typeof SearchForFacetsSchema>

export const SearchQuerySchema = Schema.Union([SearchForHitsSchema, SearchForFacetsSchema])

export type SearchQuery = Schema.Schema.Type<typeof SearchQuerySchema>

export const SearchStrategySchema = Schema.Literals(['none', 'stopIfEnoughMatches']).annotate({
  description:
    'Strategy for multiple search queries:\n\n- `none`. Run all queries.\n- `stopIfEnoughMatches`. Run the queries one by one, stopping as soon as a query matches at least the `hitsPerPage` number of results.\n',
})

export type SearchStrategy = Schema.Schema.Type<typeof SearchStrategySchema>

export const SearchForFacetValuesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    facetHits: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          value: Schema.String.annotate({
            description: 'Facet value.',
            jsonSchemaExamples: ['Mobile phone'],
          }),
          highlighted: HighlightedValueSchema,
          count: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of records with this facet value. [The count may be approximated](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['value', 'highlighted', 'count'].includes(key)),
        ),
      ),
    ).annotate({ description: 'Matching facet values.' }),
    exhaustiveFacetsCount: Schema.Boolean.annotate({
      description:
        'Whether the facet count is exhaustive (true) or approximate (false).\nFor more information, see [Why are my facet and hit counts not accurate](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).\n',
    }),
    processingTimeMS: Schema.optionalKey(ProcessingTimeMSSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['facetHits', 'exhaustiveFacetsCount', 'processingTimeMS'].includes(key),
    ),
  ),
)

export type SearchForFacetValuesResponse = Schema.Schema.Type<
  typeof SearchForFacetValuesResponseSchema
>

export const SearchResponsePartialSchema = (() => {
  const M0 = BaseSearchResponseSchema
  const M1 = SearchPaginationSchema
  const M2 = Schema.Struct({
    hits: Schema.optionalKey(
      Schema.Array(HitSchema).annotate({
        description:
          'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
      }),
    ),
    query: Schema.optionalKey(QuerySchema),
    params: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URL-encoded string of all search parameters.',
        jsonSchemaExamples: ['query=a&hitsPerPage=20'],
      }),
    ),
    extensions: Schema.optionalKey(ResponseExtensionsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'Partial search response returned when the `responseFields` parameter excludes\nfields like `hits`. Contains all possible search response properties but\nnone are required, so it acts as an unconditional fallback during oneOf\ndeserialization.\n',
})

export type SearchResponsePartial = Schema.Schema.Type<typeof SearchResponsePartialSchema>

export const SearchResultSchema = Schema.Union([
  SearchResponseSchema,
  SearchForFacetValuesResponseSchema,
  SearchResponsePartialSchema,
])

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const CursorSchema = Schema.StructWithRest(
  Schema.Struct({
    cursor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cursor to get the next page of the response.\n\nThe parameter must match the value returned in the response of a previous request.\nThe last page of the response does not return a `cursor` attribute.\n',
        jsonSchemaExamples: ['jMDY3M2MwM2QwMWUxMmQwYWI0ZTN'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['cursor'].includes(key))))

export type Cursor = Schema.Schema.Type<typeof CursorSchema>

export const BrowseParamsObjectSchema = (() => {
  const M0 = SearchParamsObjectSchema
  const M1 = CursorSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BrowseParamsObject = Schema.Schema.Type<typeof BrowseParamsObjectSchema>

export const BrowseParamsSchema = Schema.Union([BrowseParamsObjectSchema, SearchParamsStringSchema])

export type BrowseParams = Schema.Schema.Type<typeof BrowseParamsSchema>

export const BrowsePaginationSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(PageSchema),
    nbHits: Schema.optionalKey(NbHitsSchema),
    nbPages: Schema.optionalKey(NbPagesSchema),
    hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['page', 'nbHits', 'nbPages', 'hitsPerPage'].includes(key)),
  ),
)

export type BrowsePagination = Schema.Schema.Type<typeof BrowsePaginationSchema>

export const BrowseResponseSchema = (() => {
  const M0 = BaseSearchResponseSchema
  const M1 = BrowsePaginationSchema
  const M2 = SearchHitsSchema
  const M3 = CursorSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BrowseResponse = Schema.Schema.Type<typeof BrowseResponseSchema>

export const CreatedAtSchema = Schema.String.annotate({
  description: 'Date and time when the object was created, in RFC 3339 format.',
  jsonSchemaExamples: ['2023-07-04T12:49:15Z'],
})

export type CreatedAt = Schema.Schema.Type<typeof CreatedAtSchema>

export const TaskIDSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      "Unique identifier of a task.\n\nA successful API response means that a task was added to a queue.\nIt might not run immediately.\nYou can check the task's progress with the [`task` operation](https://www.algolia.com/doc/rest-api/search/get-task) and this task ID.\n",
    jsonSchemaExamples: [1514562690001],
  })

export type TaskID = Schema.Schema.Type<typeof TaskIDSchema>

export const DeletedAtSchema = Schema.String.annotate({
  description: 'Date and time when the object was deleted, in RFC 3339 format.',
  jsonSchemaExamples: ['2023-06-27T14:42:38.831Z'],
})

export type DeletedAt = Schema.Schema.Type<typeof DeletedAtSchema>

export const UpdatedAtSchema = Schema.String.annotate({
  description: 'Date and time when the object was updated, in RFC 3339 format.',
  jsonSchemaExamples: ['2023-07-04T12:49:15Z'],
})

export type UpdatedAt = Schema.Schema.Type<typeof UpdatedAtSchema>

export const DeleteByParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    facetFilters: Schema.optionalKey(FacetFiltersSchema),
    filters: Schema.optionalKey(FiltersSchema),
    numericFilters: Schema.optionalKey(NumericFiltersSchema),
    tagFilters: Schema.optionalKey(TagFiltersSchema),
    aroundLatLng: Schema.optionalKey(AroundLatLngSchema),
    aroundRadius: Schema.optionalKey(AroundRadiusSchema),
    insideBoundingBox: Schema.optionalKey(InsideBoundingBoxSchema),
    insidePolygon: Schema.optionalKey(InsidePolygonSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'facetFilters',
        'filters',
        'numericFilters',
        'tagFilters',
        'aroundLatLng',
        'aroundRadius',
        'insideBoundingBox',
        'insidePolygon',
      ].includes(key),
    ),
  ),
)

export type DeleteByParams = Schema.Schema.Type<typeof DeleteByParamsSchema>

export const UpdatedAtResponseSchema = Schema.StructWithRest(
  Schema.Struct({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['taskID', 'updatedAt'].includes(key)),
    ),
  )
  .annotate({ description: 'Response, taskID, and update timestamp.' })

export type UpdatedAtResponse = Schema.Schema.Type<typeof UpdatedAtResponseSchema>

export const ActionSchema = Schema.Literals([
  'addObject',
  'updateObject',
  'partialUpdateObject',
  'partialUpdateObjectNoCreate',
  'deleteObject',
  'delete',
  'clear',
]).annotate({
  description:
    'Which indexing operation to perform:\n\n- `addObject`: adds records to an index.\n   Equivalent to the "Add a new record (with auto-generated object ID)" operation.\n- `updateObject`: adds or replaces records in an index.\n   Equivalent to the "Add or replace a record" operation.\n- `partialUpdateObject`: adds or updates attributes within records.\n   Equivalent to the "Add or update attributes" operation with the `createIfNoExists` parameter set to true.\n   (If a record with the specified `objectID` doesn\'t exist in the specified index, this action adds the record to the index).\n- `partialUpdateObjectNoCreate`: same as `partialUpdateObject`, but with `createIfNoExists` set to false.\n   (A record isn\'t added to the index if its `objectID` doesn\'t exist).\n- `deleteObject`: delete records from an index.\n  Equivalent to the "Delete a record" operation.\n- `delete`. Delete an index. Equivalent to the "Delete an index" operation.\n- `clear`: delete all records from an index. Equivalent to the "Delete all records from an index operation".\n',
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const BatchWriteParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    requests: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          action: ActionSchema,
          body: Schema.Struct({}).annotate({
            description: 'Operation arguments (varies with specified `action`).',
            jsonSchemaExamples: [
              {
                name: 'Betty Jane McCamey',
                company: 'Vita Foods Inc.',
                email: 'betty@mccamey.com',
              },
            ],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['action', 'body'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['requests'].includes(key))),
  )
  .annotate({
    description: 'Batch parameters.',
    jsonSchemaExamples: [
      {
        requests: [
          {
            action: 'addObject',
            body: {
              name: 'Betty Jane McCamey',
              company: 'Vita Foods Inc.',
              email: 'betty@mccamey.com',
            },
          },
          {
            action: 'addObject',
            body: { name: 'Gayla geimer', company: 'Ortman McCain Co.', email: 'gayla@geimer.com' },
          },
        ],
      },
    ],
  })

export type BatchWriteParams = Schema.Schema.Type<typeof BatchWriteParamsSchema>

export const ObjectIDsSchema = Schema.Array(Schema.String).annotate({
  description: 'Unique record identifiers.',
  jsonSchemaExamples: [['record-1', 'record-2']],
})

export type ObjectIDs = Schema.Schema.Type<typeof ObjectIDsSchema>

export const BatchResponseSchema = Schema.StructWithRest(
  Schema.Struct({ taskID: TaskIDSchema, objectIDs: ObjectIDsSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['taskID', 'objectIDs'].includes(key)),
  ),
)

export type BatchResponse = Schema.Schema.Type<typeof BatchResponseSchema>

export const BaseIndexSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    attributesForFaceting: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Attributes used for [faceting](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting).\n\nFacets are attributes that let you categorize search results.\nThey can be used for filtering search results.\nBy default, no attribute is used for faceting.\nAttribute names are case-sensitive.\n\n**Modifiers**\n\n- `filterOnly("ATTRIBUTE")`.\n  Allows the attribute to be used as a filter but doesn\'t evaluate the facet values.\n\n- `searchable("ATTRIBUTE")`.\n  Allows searching for facet values.\n\n- `afterDistinct("ATTRIBUTE")`.\n  Evaluates the facet count _after_ deduplication with `distinct`.\n  This ensures accurate facet counts.\n  You can apply this modifier to searchable facets: `afterDistinct(searchable(ATTRIBUTE))`.\n',
        jsonSchemaExamples: [
          [
            'author',
            'filterOnly(isbn)',
            'searchable(edition)',
            'afterDistinct(category)',
            'afterDistinct(searchable(publisher))',
          ],
        ],
      }),
    replicas: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Creates [replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas).\n\nReplicas are copies of a primary index with the same records but different settings, synonyms, or rules.\nIf you want to offer a different ranking or sorting of your search results, you\'ll use replica indices.\nAll index operations on a primary index are automatically forwarded to its replicas.\nTo add a replica index, you must provide the complete set of replicas to this parameter.\nIf you omit a replica from this list, the replica turns into a regular, standalone index that will no longer be synced with the primary index.\n\n**Modifier**\n\n- `virtual("REPLICA")`.\n  Create a virtual replica,\n  Virtual replicas don\'t increase the number of records and are optimized for [Relevant sorting](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n',
        jsonSchemaExamples: [['virtual(prod_products_price_asc)', 'dev_products_replica']],
      }),
    paginationLimitedTo: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isLessThanOrEqualToBigInt(20000n),
      )
      .pipe(Schema.withDecodingDefault(Effect.succeed(1000n)))
      .annotate({
        description:
          "Maximum number of search results that can be obtained through pagination.\n\nHigher pagination limits might slow down your search.\nFor pagination limits above 1,000, the sorting of results beyond the 1,000th hit can't be guaranteed.\n",
        jsonSchemaExamples: [100],
      }),
    unretrievableAttributes: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          "Attributes that can't be retrieved at query time.\n\nThis can be useful if you want to use an attribute for ranking or to [restrict access](https://www.algolia.com/doc/guides/security/api-keys/how-to/user-restricted-access-to-data),\nbut don't want to include it in the search results.\nAttribute names are case-sensitive.\n",
        jsonSchemaExamples: [['total_sales']],
      }),
    disableTypoToleranceOnWords: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Creates a list of [words which require exact matches](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#turn-off-typo-tolerance-for-certain-words).\nThis also turns off [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) for the specified words.\n',
        jsonSchemaExamples: [['wheel', '1X2BCD']],
      }),
    attributesToTransliterate: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Attributes, for which you want to support [Japanese transliteration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#japanese-transliteration-and-type-ahead).\n\nTransliteration supports searching in any of the Japanese writing systems.\nTo support transliteration, you must set the indexing language to Japanese.\nAttribute names are case-sensitive.\n',
        jsonSchemaExamples: [['name', 'description']],
      }),
    ),
    camelCaseAttributes: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Attributes for which to split [camel case](https://wikipedia.org/wiki/Camel_case) words.\nAttribute names are case-sensitive.\n',
        jsonSchemaExamples: [['description']],
      }),
    decompoundedAttributes: Schema.Struct({})
      .pipe(Schema.withDecodingDefault(Effect.succeed({})))
      .annotate({
        description:
          'Searchable attributes to which Algolia should apply [word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/how-to/customize-segmentation) (decompounding).\nAttribute names are case-sensitive.\n\nCompound words are formed by combining two or more individual words,\nand are particularly prevalent in Germanic languages—for example, "firefighter".\nWith decompounding, the individual components are indexed separately.\n\nYou can specify different lists for different languages.\nDecompounding is supported for these languages:\nDutch (`nl`), German (`de`), Finnish (`fi`), Danish (`da`), Swedish (`sv`), and Norwegian (`no`).\nDecompounding doesn\'t work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won\'t be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n',
        jsonSchemaExamples: [{ de: ['name'] }],
      }),
    indexLanguages: Schema.Array(SupportedLanguageSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          "Languages for language-specific processing steps, such as word detection and dictionary settings.\n\n**Always specify an indexing language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
        jsonSchemaExamples: [['ja']],
      }),
    disablePrefixOnAttributes: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Searchable attributes for which you want to turn off [prefix matching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/#adjust-prefix-search).\nAttribute names are case-sensitive.\n',
        jsonSchemaExamples: [['sku']],
      }),
    allowCompressionOfIntegerArray: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether arrays with exclusively non-negative integers should be compressed for better performance.\nIf true, the compressed arrays may be reordered.\n',
    }),
    numericAttributesForFiltering: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Numeric attributes that can be used as [numerical filters](https://www.algolia.com/doc/guides/managing-results/rules/detecting-intent/how-to/applying-a-custom-filter-for-a-specific-query/#numerical-filters).\nAttribute names are case-sensitive.\n\nBy default, all numeric attributes are available as numerical filters.\nFor faster indexing, reduce the number of numeric attributes.\n\nTo turn off filtering for all numeric attributes, specify an attribute that doesn\'t exist in your index, such as `NO_NUMERIC_FILTERING`.\n\n**Modifier**\n\n- `equalOnly("ATTRIBUTE")`.\n  Support only filtering based on equality comparisons `=` and `!=`.\n',
        jsonSchemaExamples: [['equalOnly(quantity)', 'popularity']],
      }),
    separatorsToIndex: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description:
        'Control which non-alphanumeric characters are indexed.\n\nBy default, Algolia ignores [non-alphanumeric characters](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes/#handling-non-alphanumeric-characters) like hyphen (`-`), plus (`+`), and parentheses (`(`,`)`).\nTo include such characters, define them with `separatorsToIndex`.\n\nSeparators are all non-letter characters except spaces and currency characters, such as $€£¥.\n\nWith `separatorsToIndex`, Algolia treats separator characters as separate words.\nFor example, in a search for "Disney+", Algolia considers "Disney" and "+" as two separate words.\n',
      jsonSchemaExamples: ['+#'],
    }),
    searchableAttributes: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Attributes used for searching. Attribute names are case-sensitive.\n\nBy default, all attributes are searchable and the [Attribute](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#attribute) ranking criterion is turned off.\nWith a non-empty list, Algolia only returns results with matches in the selected attributes.\nIn addition, the Attribute ranking criterion is turned on: matches in attributes that are higher in the list of `searchableAttributes` rank first.\nTo make matches in two attributes rank equally, include them in a comma-separated string, such as `"title,alternate_title"`.\nAttributes with the same priority are always unordered.\n\nFor more information, see [Searchable attributes](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/setting-searchable-attributes).\n\n**Modifier**\n\n- `unordered("ATTRIBUTE")`.\n  Ignore the position of a match within the attribute.\n\nWithout a modifier, matches at the beginning of an attribute rank higher than matches at the end.\n',
        jsonSchemaExamples: [
          ['title,alternative_title', 'author', 'unordered(text)', 'emails.personal'],
        ],
      }),
    userData: Schema.optionalKey(UserDataSchema),
    customNormalization: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)).annotate({
        description:
          "Characters and their normalized replacements.\nThis overrides Algolia's default [normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization).\n",
        jsonSchemaExamples: [{ default: { ä: 'ae', ü: 'ue' } }],
      }),
    ),
    attributeForDistinct: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Attribute that should be used to establish groups of results.\nAttribute names are case-sensitive.\n\nAll records with the same value for this attribute are considered a group.\nYou can combine `attributeForDistinct` with the `distinct` search parameter to control\nhow many items per group are included in the search results.\n\nIf you want to use the same attribute also for faceting, use the `afterDistinct` modifier of the `attributesForFaceting` setting.\nThis applies faceting _after_ deduplication, which will result in accurate facet counts.\n',
        jsonSchemaExamples: ['url'],
      }),
    ),
    maxFacetHits: Schema.optionalKey(MaxFacetHitsSchema),
    keepDiacriticsOnCharacters: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('')),
    ).annotate({
      description:
        'Characters for which diacritics should be preserved.\n\nBy default, Algolia removes diacritics from letters.\nFor example, `é` becomes `e`. If this causes issues in your search,\nyou can specify characters that should keep their diacritics.\n',
      jsonSchemaExamples: ['øé'],
    }),
    customRanking: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Attributes to use as [custom ranking](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking).\nAttribute names are case-sensitive.\n\nThe custom ranking attributes decide which items are shown first if the other ranking criteria are equal.\n\nRecords with missing values for your selected custom ranking attributes are always sorted last.\nBoolean attributes are sorted based on their alphabetical order.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nIf you use two or more custom ranking attributes,\n[reduce the precision](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking/how-to/controlling-custom-ranking-metrics-precision) of your first attributes,\nor the other attributes will never be applied.\n',
        jsonSchemaExamples: [['desc(popularity)', 'asc(price)']],
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'attributesForFaceting',
        'replicas',
        'paginationLimitedTo',
        'unretrievableAttributes',
        'disableTypoToleranceOnWords',
        'attributesToTransliterate',
        'camelCaseAttributes',
        'decompoundedAttributes',
        'indexLanguages',
        'disablePrefixOnAttributes',
        'allowCompressionOfIntegerArray',
        'numericAttributesForFiltering',
        'separatorsToIndex',
        'searchableAttributes',
        'userData',
        'customNormalization',
        'attributeForDistinct',
        'maxFacetHits',
        'keepDiacriticsOnCharacters',
        'customRanking',
      ].includes(key),
    ),
  ),
)

export type BaseIndexSettings = Schema.Schema.Type<typeof BaseIndexSettingsSchema>

export const IndexSettingsSchema = (() => {
  const M0 = BaseIndexSettingsSchema
  const M1 = IndexSettingsAsSearchParamsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Index settings.' })

export type IndexSettings = Schema.Schema.Type<typeof IndexSettingsSchema>

export const WithPrimarySchema = Schema.StructWithRest(
  Schema.Struct({
    primary: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Replica indices only: the name of the primary index for this replica.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['primary'].includes(key))))

export type WithPrimary = Schema.Schema.Type<typeof WithPrimarySchema>

export const SettingsResponseSchema = (() => {
  const M0 = IndexSettingsSchema
  const M1 = WithPrimarySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SettingsResponse = Schema.Schema.Type<typeof SettingsResponseSchema>

export const SynonymTypeSchema = Schema.Literals([
  'synonym',
  'onewaysynonym',
  'altcorrection1',
  'altcorrection2',
  'placeholder',
  'oneWaySynonym',
  'altCorrection1',
  'altCorrection2',
]).annotate({ description: 'Synonym type.', jsonSchemaExamples: ['onewaysynonym'] })

export type SynonymType = Schema.Schema.Type<typeof SynonymTypeSchema>

export const SynonymHitSchema = Schema.StructWithRest(
  Schema.Struct({
    objectID: Schema.String.annotate({
      description: 'Unique identifier of a synonym object.',
      jsonSchemaExamples: ['synonymID'],
    }),
    type: SynonymTypeSchema,
    synonyms: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Words or phrases considered equivalent.',
        jsonSchemaExamples: [['vehicle', 'auto']],
      }),
    ),
    input: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
        jsonSchemaExamples: ['car'],
      }),
    ),
    word: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
        jsonSchemaExamples: ['car'],
      }),
    ),
    corrections: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Words to be matched in records.',
        jsonSchemaExamples: [['vehicle', 'auto']],
      }),
    ),
    placeholder: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
        jsonSchemaExamples: ['<Street>'],
      }),
    ),
    replacements: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
        jsonSchemaExamples: [['street', 'st']],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'objectID',
          'type',
          'synonyms',
          'input',
          'word',
          'corrections',
          'placeholder',
          'replacements',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Synonym object.' })

export type SynonymHit = Schema.Schema.Type<typeof SynonymHitSchema>

export const IdSchema = Schema.String.annotate({
  description: 'Unique identifier of a synonym object.',
  jsonSchemaExamples: ['12'],
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const SynonymHitsSchema = Schema.Array(SynonymHitSchema).annotate({
  description: 'Matching synonyms.',
})

export type SynonymHits = Schema.Schema.Type<typeof SynonymHitsSchema>

export const SearchSynonymsResponseSchema = Schema.Struct({
  hits: SynonymHitsSchema,
  nbHits: NbHitsSchema,
})

export type SearchSynonymsResponse = Schema.Schema.Type<typeof SearchSynonymsResponseSchema>

export const KeyStringSchema = Schema.String.annotate({
  description: 'API key.',
  jsonSchemaExamples: ['13ad45b4d0a2f6ea65ecbddf6aa260f2'],
})

export type KeyString = Schema.Schema.Type<typeof KeyStringSchema>

export const CreatedAtTimestampSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description: 'Timestamp when the object was created, in milliseconds since the Unix epoch.',
    jsonSchemaExamples: [1656345570000],
  })

export type CreatedAtTimestamp = Schema.Schema.Type<typeof CreatedAtTimestampSchema>

export const BaseGetApiKeyResponseSchema = Schema.StructWithRest(
  Schema.Struct({ value: KeyStringSchema, createdAt: CreatedAtTimestampSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['value', 'createdAt'].includes(key)),
  ),
)

export type BaseGetApiKeyResponse = Schema.Schema.Type<typeof BaseGetApiKeyResponseSchema>

export const AclSchema = Schema.Literals([
  'addObject',
  'analytics',
  'browse',
  'deleteObject',
  'deleteIndex',
  'editSettings',
  'inference',
  'listIndexes',
  'logs',
  'personalization',
  'recommendation',
  'search',
  'seeUnretrievableAttributes',
  'settings',
  'usage',
  'nluWriteProject',
  'nluReadProject',
  'nluWriteEntity',
  'nluReadEntity',
  'nluWriteIntent',
  'nluReadIntent',
  'nluPrediction',
  'nluReadAnswers',
]).annotate({ description: 'Access control list permissions.' })

export type Acl = Schema.Schema.Type<typeof AclSchema>

export const ApiKeySchema = Schema.StructWithRest(
  Schema.Struct({
    acl: Schema.Array(AclSchema)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
        jsonSchemaExamples: [['search', 'addObject']],
      }),
    description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description: 'Description of an API key to help you identify this API key.',
      jsonSchemaExamples: ['Used for indexing by the CLI'],
    }),
    indexes: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        jsonSchemaExamples: [['dev_*', 'prod_en_products']],
      }),
    maxHitsPerQuery: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
      }),
    maxQueriesPerIPPerHour: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
      }),
    queryParameters: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description:
        'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
      jsonSchemaExamples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
    }),
    referers: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
        jsonSchemaExamples: [['*algolia.com*']],
      }),
    validity: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
        jsonSchemaExamples: [86400],
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acl',
          'description',
          'indexes',
          'maxHitsPerQuery',
          'maxQueriesPerIPPerHour',
          'queryParameters',
          'referers',
          'validity',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'API key object.' })

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const GetApiKeyResponseSchema = (() => {
  const M0 = BaseGetApiKeyResponseSchema
  const M1 = ApiKeySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GetApiKeyResponse = Schema.Schema.Type<typeof GetApiKeyResponseSchema>

export const AddApiKeyResponseSchema = Schema.StructWithRest(
  Schema.Struct({ key: KeyStringSchema, createdAt: CreatedAtSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['key', 'createdAt'].includes(key)),
  ),
)

export type AddApiKeyResponse = Schema.Schema.Type<typeof AddApiKeyResponseSchema>

export const RuleIDSchema = Schema.String.annotate({
  description: 'Unique identifier of a rule object.',
})

export type RuleID = Schema.Schema.Type<typeof RuleIDSchema>

export const AnchoringSchema = Schema.Literals([
  'is',
  'startsWith',
  'endsWith',
  'contains',
]).annotate({
  description:
    'Which part of the search query the pattern should match:\n\n- `startsWith`. The pattern must match the beginning of the query.\n- `endsWith`. The pattern must match the end of the query.\n- `is`. The pattern must match the query exactly.\n- `contains`. The pattern must match anywhere in the query.\n\nEmpty queries are only allowed as patterns with `anchoring: is`.\n',
})

export type Anchoring = Schema.Schema.Type<typeof AnchoringSchema>

export const ContextSchema = Schema.String.check(Schema.isPattern(/[A-Za-z0-9_-]+/)).annotate({
  description:
    'An additional restriction that only triggers the rule, when the search has the same value as `ruleContexts` parameter.\nFor example, if `context: mobile`, the rule is only triggered when the search request has a matching `ruleContexts: mobile`.\nA rule context must only contain alphanumeric characters.\n',
  jsonSchemaExamples: ['mobile'],
})

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const ConditionSchema = Schema.StructWithRest(
  Schema.Struct({
    pattern: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Query pattern that triggers the rule.\n\nYou can use either a literal string, or a special pattern `{facet:ATTRIBUTE}`, where `ATTRIBUTE` is a facet name.\nThe rule is triggered if the query matches the literal string or a value of the specified facet.\nFor example, with `pattern: {facet:genre}`, the rule is triggered when users search for a genre, such as "comedy".\n',
        jsonSchemaExamples: ['{facet:genre}'],
      }),
    ),
    anchoring: Schema.optionalKey(AnchoringSchema),
    alternatives: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Whether the pattern should match plurals, synonyms, and typos.',
    }),
    context: Schema.optionalKey(ContextSchema),
    filters: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Filters that trigger the rule.\n\nYou can add filters using the syntax `facet:value` so that the rule is triggered, when the specific filter is selected.\nYou can use `filters` on its own or combine it with the `pattern` parameter.\nYou can't combine multiple filters with `OR` and you can't use numeric filters.\n",
        jsonSchemaExamples: ['genre:comedy'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['pattern', 'anchoring', 'alternatives', 'context', 'filters'].includes(key),
    ),
  ),
)

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const EditTypeSchema = Schema.Literals(['remove', 'replace']).annotate({
  description: 'Type of edit.',
})

export type EditType = Schema.Schema.Type<typeof EditTypeSchema>

export const EditSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(EditTypeSchema),
    delete: Schema.optionalKey(
      Schema.String.annotate({ description: 'Text or patterns to remove from the query string.' }),
    ),
    insert: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Text to be added in place of the deleted text inside the query string.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'delete', 'insert'].includes(key)),
  ),
)

export type Edit = Schema.Schema.Type<typeof EditSchema>

export const ConsequenceQueryObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    remove: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Words to remove from the search query.',
      }),
    ),
    edits: Schema.optionalKey(
      Schema.Array(EditSchema).annotate({ description: 'Changes to make to the search query.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['remove', 'edits'].includes(key)),
  ),
)

export type ConsequenceQueryObject = Schema.Schema.Type<typeof ConsequenceQueryObjectSchema>

export const ConsequenceQuerySchema = Schema.Union([
  ConsequenceQueryObjectSchema,
  Schema.String,
]).annotate({
  description:
    'Replace or edit the search query.\n\nIf `consequenceQuery` is a string, the entire search query is replaced with that string.\nIf `consequenceQuery` is an object, it describes incremental edits made to the query.\n',
})

export type ConsequenceQuery = Schema.Schema.Type<typeof ConsequenceQuerySchema>

export const AutomaticFacetFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    facet: Schema.String.annotate({
      description:
        'Facet name to be applied as filter.\nThe name must match placeholders in the `pattern` parameter.\nFor example, with `pattern: {facet:genre}`, `automaticFacetFilters` must be `genre`.\n',
    }),
    score: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({ description: 'Filter scores to give different weights to individual filters.' }),
    disjunctive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether the filter is disjunctive or conjunctive.\n\nIf true the filter has multiple matches, multiple occurrences are combined with the logical `OR` operation.\nIf false, multiple occurrences are combined with the logical `AND` operation.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['facet', 'score', 'disjunctive'].includes(key)),
    ),
  )
  .annotate({ description: 'Filter or optional filter to be applied to the search.' })

export type AutomaticFacetFilter = Schema.Schema.Type<typeof AutomaticFacetFilterSchema>

export const AutomaticFacetFiltersSchema = Schema.Union([
  Schema.Array(AutomaticFacetFilterSchema),
  Schema.Array(Schema.String),
]).annotate({
  description:
    'Filter to be applied to the search.\n\nYou can use this to respond to search queries that match a facet value.\nFor example, if users search for "comedy", which matches a facet value of the "genre" facet,\nyou can filter the results to show the top-ranked comedy movies.\n',
})

export type AutomaticFacetFilters = Schema.Schema.Type<typeof AutomaticFacetFiltersSchema>

export const ParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(ConsequenceQuerySchema),
    automaticFacetFilters: Schema.optionalKey(AutomaticFacetFiltersSchema),
    automaticOptionalFacetFilters: Schema.optionalKey(AutomaticFacetFiltersSchema),
    renderingContent: Schema.optionalKey(RenderingContentSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'query',
          'automaticFacetFilters',
          'automaticOptionalFacetFilters',
          'renderingContent',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Parameters to apply to this search.\n\nYou can use all search parameters, plus special `automaticFacetFilters`, `automaticOptionalFacetFilters`, and `query`.\n',
  })

export type Params = Schema.Schema.Type<typeof ParamsSchema>

export const ConsequenceParamsSchema = (() => {
  const M0 = BaseSearchParamsWithoutQuerySchema
  const M1 = IndexSettingsAsSearchParamsSchema
  const M2 = ParamsSchema
  const M3 = SearchParamsAllowReRankingSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsequenceParams = Schema.Schema.Type<typeof ConsequenceParamsSchema>

export const PromotePositionSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Position in the search results where you want to show the promoted records.',
  jsonSchemaExamples: [0],
})

export type PromotePosition = Schema.Schema.Type<typeof PromotePositionSchema>

export const PromoteObjectIDsSchema = Schema.StructWithRest(
  Schema.Struct({
    objectIDs: Schema.Array(ObjectIDSchema)
      .check(Schema.isMaxLength(100))
      .annotate({
        description:
          'Object IDs of the records you want to promote.\n\nThe records are placed as a group at the `position`.\nFor example, if you want to promote four records to position `0`,\nthey will be the first four search results.\n',
      }),
    position: PromotePositionSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['objectIDs', 'position'].includes(key)),
    ),
  )
  .annotate({ description: 'Records to promote.' })

export type PromoteObjectIDs = Schema.Schema.Type<typeof PromoteObjectIDsSchema>

export const PromoteObjectIDSchema = Schema.StructWithRest(
  Schema.Struct({ objectID: ObjectIDSchema, position: PromotePositionSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['objectID', 'position'].includes(key)),
    ),
  )
  .annotate({ description: 'Record to promote.' })

export type PromoteObjectID = Schema.Schema.Type<typeof PromoteObjectIDSchema>

export const PromoteSchema = Schema.Union([PromoteObjectIDsSchema, PromoteObjectIDSchema])

export type Promote = Schema.Schema.Type<typeof PromoteSchema>

export const ConsequenceSchema = Schema.StructWithRest(
  Schema.Struct({
    params: Schema.optionalKey(ConsequenceParamsSchema),
    promote: Schema.optionalKey(
      Schema.Array(PromoteSchema)
        .check(Schema.isMaxLength(300))
        .annotate({
          description:
            'Records you want to pin to a specific position in the search results.\n\nYou can promote up to 300 records, either individually, or as groups of up to 100 records each.\n',
        }),
    ),
    filterPromotes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      {
        description:
          'Determines whether promoted records must also match active filters for the consequence to apply.\n\nThis ensures user-applied filters take priority and irrelevant matches aren\'t shown.\nFor example, if you promote a record with `color: red` but the user filters for `color: blue`,\nthe "red" record won\'t be shown.\n\n> In the Algolia dashboard, when you use the **Pin an item** consequence, `filterPromotes` appears as the checkbox: **Pinned items must match active filters to be displayed.** For examples, see [Promote results with rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits/#promote-results-matching-active-filters).\n',
      },
    ),
    hide: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(Schema.Struct({ objectID: ObjectIDSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['objectID'].includes(key)),
            ),
          )
          .annotate({ description: 'Object ID of the record to hide.' }),
      )
        .check(Schema.isMaxLength(50))
        .annotate({ description: 'Records you want to hide from the search results.' }),
    ),
    redirect: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          indexName: Schema.String.annotate({
            description: 'Name of the virtual replica index to redirect searches to.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['indexName'].includes(key)),
          ),
        )
        .annotate({
          description:
            'Redirect to a virtual replica index.\n\nThis consequence is only valid for rules with `scope: redirect`.\n',
        }),
    ),
    userData: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          "A JSON object with custom data that will be appended to the `userData` array in the response.\nThis object isn't interpreted by the API and is limited to 1&nbsp;kB of minified JSON.\n",
        jsonSchemaExamples: [
          { settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' },
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['params', 'promote', 'filterPromotes', 'hide', 'redirect', 'userData'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Effect of the rule.\n\nFor more information, see [Consequences](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#consequences).\n',
  })

export type Consequence = Schema.Schema.Type<typeof ConsequenceSchema>

export const TimeRangeSchema = Schema.StructWithRest(
  Schema.Struct({
    from: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Timestamp when the rule should start to be active, measured in seconds since the Unix epoch.',
        }),
    ),
    until: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Timestamp when the rule should stop to be active, measured in seconds since the Unix epoch.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['from', 'until'].includes(key))),
)

export type TimeRange = Schema.Schema.Type<typeof TimeRangeSchema>

export const RuleSchema = Schema.StructWithRest(
  Schema.Struct({
    objectID: RuleIDSchema,
    conditions: Schema.optionalKey(
      Schema.Array(ConditionSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(25))
        .annotate({
          description:
            "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
        }),
    ),
    consequence: ConsequenceSchema,
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Description of the rule's purpose to help you distinguish between different rules.",
        jsonSchemaExamples: ['Display a promotional banner'],
      }),
    ),
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'Whether the rule is active.',
    }),
    validity: Schema.optionalKey(
      Schema.Array(TimeRangeSchema).annotate({
        description: 'Time periods when the rule is active.',
      }),
    ),
    tags: Schema.optionalKey(Schema.Array(Schema.String)),
    scope: Schema.optionalKey(Schema.String),
    condition: Schema.optionalKey(
      ConditionSchema.annotate({
        description:
          'Legacy field for a single condition. This field is maintained for backward compatibility \nwith older rules but should not be used in new implementations.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'objectID',
          'conditions',
          'consequence',
          'description',
          'enabled',
          'validity',
          'tags',
          'scope',
          'condition',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Rule object.' })

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const ParametersQuerySchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({ description: 'Search query for rules.' })

export type ParametersQuery = Schema.Schema.Type<typeof ParametersQuerySchema>

export const ParametersPageSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({
  description:
    'Requested page of the API response.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
})

export type ParametersPage = Schema.Schema.Type<typeof ParametersPageSchema>

export const ParametersHitsPerPageSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(1000),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
  .annotate({
    description:
      'Maximum number of hits per page.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
  })

export type ParametersHitsPerPage = Schema.Schema.Type<typeof ParametersHitsPerPageSchema>

export const DictionaryTypeSchema = Schema.Literals(['plurals', 'stopwords', 'compounds'])

export type DictionaryType = Schema.Schema.Type<typeof DictionaryTypeSchema>

export const DictionaryActionSchema = Schema.Literals(['addEntry', 'deleteEntry']).annotate({
  description: 'Actions to perform.',
})

export type DictionaryAction = Schema.Schema.Type<typeof DictionaryActionSchema>

export const DictionaryEntryStateSchema = Schema.Literals(['enabled', 'disabled'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('enabled')))
  .annotate({ description: 'Whether a dictionary entry is active.' })

export type DictionaryEntryState = Schema.Schema.Type<typeof DictionaryEntryStateSchema>

export const DictionaryEntryTypeSchema = Schema.Literals(['custom', 'standard']).annotate({
  description:
    'Whether a dictionary entry is provided by Algolia (standard), or has been added by you (custom).',
})

export type DictionaryEntryType = Schema.Schema.Type<typeof DictionaryEntryTypeSchema>

export const DictionaryEntrySchema = Schema.Struct({
  objectID: Schema.String.annotate({
    description: 'Unique identifier for the dictionary entry.',
    jsonSchemaExamples: ['828afd405e1f4fe950b6b98c2c43c032'],
  }),
  language: Schema.optionalKey(SupportedLanguageSchema),
  word: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Matching dictionary word for `stopwords` and `compounds` dictionaries.',
      jsonSchemaExamples: ['the'],
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Matching words in the `plurals` dictionary including declensions.',
      jsonSchemaExamples: [['cheval', 'cheveaux']],
    }),
  ),
  decomposition: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Invividual components of a compound word in the `compounds` dictionary.',
      jsonSchemaExamples: [['kopf', 'schmerz', 'tablette']],
    }),
  ),
  state: Schema.optionalKey(DictionaryEntryStateSchema),
  type: Schema.optionalKey(DictionaryEntryTypeSchema),
}).annotate({ description: 'Dictionary entry.' })

export type DictionaryEntry = Schema.Schema.Type<typeof DictionaryEntrySchema>

export const SearchDictionaryEntriesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hits: Schema.Array(DictionaryEntrySchema).annotate({
      description: 'Dictionary entries matching the search criteria.',
    }),
    page: ParametersPageSchema,
    nbHits: NbHitsSchema,
    nbPages: NbPagesSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hits', 'page', 'nbHits', 'nbPages'].includes(key)),
  ),
)

export type SearchDictionaryEntriesResponse = Schema.Schema.Type<
  typeof SearchDictionaryEntriesResponseSchema
>

export const StandardEntrySchema = Schema.Union([
  Schema.Record(Schema.String, Schema.Boolean).annotate({
    description: 'Key-value pair of a language ISO code and a boolean value.',
    jsonSchemaExamples: [{ fr: false }],
  }),
  Schema.Null,
])

export type StandardEntry = Schema.Schema.Type<typeof StandardEntrySchema>

export const StandardEntriesSchema = Schema.StructWithRest(
  Schema.Struct({
    plurals: Schema.optionalKey(
      StandardEntrySchema.annotate({
        description:
          'Not supported. The API rejects this property with HTTP 400.\nYou cannot turn off the built-in plurals dictionary.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    stopwords: Schema.optionalKey(StandardEntrySchema),
    compounds: Schema.optionalKey(
      StandardEntrySchema.annotate({
        description:
          'Not supported. The API rejects this property with HTTP 400.\nYou cannot turn off the built-in compounds dictionary.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['plurals', 'stopwords', 'compounds'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Turn off the built-in Algolia stop words for specific languages.\nOnly `stopwords` is supported.\nThe keys of the `stopwords` object are [language ISO codes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages) of languages with a built-in stop-word dictionary.\n',
  })

export type StandardEntries = Schema.Schema.Type<typeof StandardEntriesSchema>

export const DictionaryLanguageSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      nbCustomEntries: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of custom dictionary entries.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['nbCustomEntries'].includes(key)),
      ),
    )
    .annotate({
      description:
        "Dictionary type. If `null`, this dictionary type isn't supported for the language.",
    }),
  Schema.Null,
])

export type DictionaryLanguage = Schema.Schema.Type<typeof DictionaryLanguageSchema>

export const LanguagesSchema = Schema.StructWithRest(
  Schema.Struct({
    plurals: DictionaryLanguageSchema,
    stopwords: DictionaryLanguageSchema,
    compounds: DictionaryLanguageSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['plurals', 'stopwords', 'compounds'].includes(key)),
    ),
  )
  .annotate({ description: 'Dictionary language.' })

export type Languages = Schema.Schema.Type<typeof LanguagesSchema>

export const UserIDSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9 \-*.]+$/)).annotate({
  description: 'Unique identifier of the user who makes the search request.',
  jsonSchemaExamples: ['user1'],
})

export type UserID = Schema.Schema.Type<typeof UserIDSchema>

export const UserIdSchema = Schema.Struct({
  userID: UserIDSchema,
  clusterName: Schema.String.annotate({
    description: 'Cluster to which the user is assigned.',
    jsonSchemaExamples: ['c1-test'],
  }),
  nbRecords: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of records belonging to the user.',
    jsonSchemaExamples: [42],
  }),
  dataSize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Data size used by the user.',
    jsonSchemaExamples: [0],
  }),
}).annotate({ description: 'Unique user ID.' })

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const ClusterNameSchema = Schema.String.annotate({
  description: 'Cluster name.',
  jsonSchemaExamples: ['c11-test'],
})

export type ClusterName = Schema.Schema.Type<typeof ClusterNameSchema>

export const NbRecordsSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of records in the cluster.',
  jsonSchemaExamples: [3],
})

export type NbRecords = Schema.Schema.Type<typeof NbRecordsSchema>

export const DataSizeSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Data size taken by all the users assigned to the cluster.',
  jsonSchemaExamples: [481],
})

export type DataSize = Schema.Schema.Type<typeof DataSizeSchema>

export const SourceSchema = Schema.Struct({
  source: Schema.String.annotate({
    description: 'IP address range of the source.',
    jsonSchemaExamples: ['10.0.0.1/32'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source description.',
      jsonSchemaExamples: ['Server subnet'],
    }),
  ),
}).annotate({ description: 'Source.' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const SourcesSchema = Schema.Array(SourceSchema).annotate({ description: 'Sources.' })

export type Sources = Schema.Schema.Type<typeof SourcesSchema>

export const LogTypeSchema = Schema.Literals(['all', 'query', 'build', 'error']).pipe(
  Schema.withDecodingDefault(Effect.succeed('all')),
)

export type LogType = Schema.Schema.Type<typeof LogTypeSchema>

export const TaskStatusSchema = Schema.Literals(['published', 'notPublished']).annotate({
  description: 'Task status, `published` if the task is completed, `notPublished` otherwise.',
})

export type TaskStatus = Schema.Schema.Type<typeof TaskStatusSchema>

export const GetTaskResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    status: TaskStatusSchema,
    pendingTask: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        "Indicates whether the index has pending tasks. This value is deprecated and always `false`. Don't use it.",
      jsonSchemaDeprecated: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['status', 'pendingTask'].includes(key)),
  ),
)

export type GetTaskResponse = Schema.Schema.Type<typeof GetTaskResponseSchema>

export const OperationTypeSchema = Schema.Literals(['move', 'copy']).annotate({
  description: 'Operation to perform on the index.',
  jsonSchemaExamples: ['copy'],
})

export type OperationType = Schema.Schema.Type<typeof OperationTypeSchema>

export const ScopeTypeSchema = Schema.Literals(['settings', 'synonyms', 'rules'])

export type ScopeType = Schema.Schema.Type<typeof ScopeTypeSchema>

export const FetchedIndexAbTestTargetSchema = Schema.Struct({
  indexName: Schema.String.annotate({
    description: 'Index name to match. Use `*` to target the entire application.',
    jsonSchemaExamples: ['movies'],
  }),
}).annotate({ description: 'A/B test target criteria. Only present for v2 and later tests.' })

export type FetchedIndexAbTestTarget = Schema.Schema.Type<typeof FetchedIndexAbTestTargetSchema>

export const FetchedIndexAbTestVariantSchema = Schema.Struct({
  indexName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Index name of the variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
      jsonSchemaExamples: ['movies'],
    }),
  ),
  percentage: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Percentage of search traffic routed to this variant.',
    jsonSchemaExamples: [50],
  }),
  customSearchParameters: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL-encoded custom search parameters applied to this variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "Type-specific configuration. Only present for v2 and later tests. Shape depends on the parent A/B test's `type`.",
    }),
  ),
}).annotate({ description: 'A/B test variant for an index.' })

export type FetchedIndexAbTestVariant = Schema.Schema.Type<typeof FetchedIndexAbTestVariantSchema>

export const FetchedIndexAbTestSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'A/B test ID.',
    jsonSchemaExamples: [12345],
  }),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A/B test schema version. Only present for v2 and later tests.',
      jsonSchemaExamples: [2],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A/B test type. Only present for v2 and later tests. Currently always `index-configuration`.',
      jsonSchemaExamples: ['index-configuration'],
    }),
  ),
  target: Schema.optionalKey(FetchedIndexAbTestTargetSchema),
  variants: Schema.Array(FetchedIndexAbTestVariantSchema).annotate({
    description: 'A/B test variants.',
  }),
}).annotate({
  description: 'A/B test metadata. Only present if the index is part of an active A/B test.',
})

export type FetchedIndexAbTest = Schema.Schema.Type<typeof FetchedIndexAbTestSchema>

export const FetchedIndexSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'Index name.', jsonSchemaExamples: ['movies'] }),
    createdAt: Schema.String.annotate({
      description: 'Index creation date. An empty string means that the index has no records.',
      jsonSchemaExamples: ['2022-09-19T16:36:44.471Z'],
    }),
    updatedAt: UpdatedAtSchema,
    entries: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of records contained in the index.',
      jsonSchemaExamples: [100],
    }),
    dataSize: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of bytes of the index in minified format.',
        jsonSchemaExamples: [48450],
      }),
    fileSize: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of bytes of the index binary file.',
        jsonSchemaExamples: [112927],
      }),
    lastBuildTimeS: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Last build time.',
      jsonSchemaExamples: [3],
    }),
    numberOfPendingTasks: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'Number of pending indexing operations. This value is deprecated and should not be used.',
      }),
    pendingTask: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'A boolean which says whether the index has pending tasks. This value is deprecated and should not be used.',
    }),
    primary: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only present if the index is a replica. Contains the name of the related primary index.',
        jsonSchemaExamples: ['T02'],
      }),
    ),
    replicas: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Only present if the index is a primary index with replicas. Contains the names of all linked replicas.',
        jsonSchemaExamples: [['T02_push', 'T2replica']],
      }),
    ),
    virtual: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only present if the index is a [virtual replica](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-an-index-alphabetically/#virtual-replicas).',
      }),
    ),
    abTest: Schema.optionalKey(FetchedIndexAbTestSchema),
    sourceABTest: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the index that owns the A/B test configuration. Only present when this index participates in an A/B test configured on another index.',
        jsonSchemaExamples: ['movies_dev_a'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'createdAt',
        'updatedAt',
        'entries',
        'dataSize',
        'fileSize',
        'lastBuildTimeS',
        'numberOfPendingTasks',
        'pendingTask',
        'primary',
        'replicas',
        'virtual',
        'abTest',
        'sourceABTest',
      ].includes(key),
    ),
  ),
)

export type FetchedIndex = Schema.Schema.Type<typeof FetchedIndexSchema>

export const ListIndicesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(FetchedIndexSchema).annotate({
      description: 'All indices in your Algolia application.',
    }),
    nbPages: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of pages.',
        jsonSchemaExamples: [100],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'nbPages'].includes(key)),
  ),
)

export type ListIndicesResponse = Schema.Schema.Type<typeof ListIndicesResponseSchema>

export const ApiKeyOperationSchema = Schema.Literals(['add', 'delete', 'update'])

export type ApiKeyOperation = Schema.Schema.Type<typeof ApiKeyOperationSchema>

export const SecuredApiKeyRestrictionsSchema = Schema.StructWithRest(
  Schema.Struct({
    searchParams: Schema.optionalKey(SearchParamsObjectSchema),
    filters: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
      }),
    ),
    validUntil: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
        }),
    ),
    restrictIndices: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
      }),
    ),
    restrictSources: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
        jsonSchemaExamples: ['192.168.1.0/24'],
      }),
    ),
    userToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'searchParams',
        'filters',
        'validUntil',
        'restrictIndices',
        'restrictSources',
        'userToken',
      ].includes(key),
    ),
  ),
)

export type SecuredApiKeyRestrictions = Schema.Schema.Type<typeof SecuredApiKeyRestrictionsSchema>

export const ReplaceAllObjectsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    copyOperationResponse: UpdatedAtResponseSchema.annotate({
      description: 'The response of the `operationIndex` request for the `copy` operation.',
    }),
    batchResponses: Schema.Array(BatchResponseSchema).annotate({
      description: 'The response of the `batch` request(s).',
    }),
    moveOperationResponse: UpdatedAtResponseSchema.annotate({
      description: 'The response of the `operationIndex` request for the `move` operation.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['copyOperationResponse', 'batchResponses', 'moveOperationResponse'].includes(key),
    ),
  ),
)

export type ReplaceAllObjectsResponse = Schema.Schema.Type<typeof ReplaceAllObjectsResponseSchema>

export const RunIDSchema = Schema.String.annotate({
  description: 'Universally unique identifier (UUID) of a task run.',
  jsonSchemaExamples: ['6c02aeb1-775e-418e-870b-1faccd4b2c0f'],
})

export type RunID = Schema.Schema.Type<typeof RunIDSchema>

export const EventIDSchema = Schema.String.annotate({
  description: 'Universally unique identifier (UUID) of an event.',
  jsonSchemaExamples: ['6c02aeb1-775e-418e-870b-1faccd4b2c0f'],
})

export type EventID = Schema.Schema.Type<typeof EventIDSchema>

export const EventStatusSchema = Schema.Union([
  Schema.Literals(['created', 'started', 'retried', 'failed', 'succeeded', 'critical']),
  Schema.Null,
])

export type EventStatus = Schema.Schema.Type<typeof EventStatusSchema>

export const EventTypeSchema = Schema.Literals(['fetch', 'record', 'log', 'transform'])

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const PublishedAtSchema = Schema.String.annotate({
  description: 'Date and time when the resource was published, in RFC 3339 format.',
})

export type PublishedAt = Schema.Schema.Type<typeof PublishedAtSchema>

export const EventSchema = Schema.StructWithRest(
  Schema.Struct({
    eventID: EventIDSchema,
    runID: RunIDSchema,
    status: EventStatusSchema,
    type: EventTypeSchema,
    batchSize: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isMultipleOf(1),
    ).annotate({ description: 'The extracted record batch size.', jsonSchemaExamples: [10] }),
    data: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    publishedAt: PublishedAtSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['eventID', 'runID', 'status', 'type', 'batchSize', 'data', 'publishedAt'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An event describe a step of the task execution flow.' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const CreatedAt2Schema = Schema.String.annotate({
  description: 'Date and time when the resource was created, in RFC 3339 format.',
})

export type CreatedAt2 = Schema.Schema.Type<typeof CreatedAt2Schema>

export const WatchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    runID: RunIDSchema,
    eventID: Schema.optionalKey(EventIDSchema),
    data: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          'This field is always null when used with the Push endpoint.\nWhen used for a source discover or source validate run, it will include the sampled data of the source.\n',
      }),
    ),
    events: Schema.optionalKey(
      Schema.Array(EventSchema).annotate({
        description: 'in case of error, observability events will be added to the response.',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'a message describing the outcome of the operation that has been ran (push, discover or validate) run.',
      }),
    ),
    createdAt: Schema.optionalKey(CreatedAt2Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['runID', 'eventID', 'data', 'events', 'message', 'createdAt'].includes(key),
    ),
  ),
)

export type WatchResponse = Schema.Schema.Type<typeof WatchResponseSchema>

export const ReplaceAllObjectsWithTransformationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    copyOperationResponse: UpdatedAtResponseSchema.annotate({
      description: 'The response of the `operationIndex` request for the `copy` operation.',
    }),
    watchResponses: Schema.Array(WatchResponseSchema).annotate({
      description: 'The response of the `push` request(s).',
    }),
    moveOperationResponse: UpdatedAtResponseSchema.annotate({
      description: 'The response of the `operationIndex` request for the `move` operation.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['copyOperationResponse', 'watchResponses', 'moveOperationResponse'].includes(key),
    ),
  ),
)

export type ReplaceAllObjectsWithTransformationResponse = Schema.Schema.Type<
  typeof ReplaceAllObjectsWithTransformationResponseSchema
>

export const PathInPathParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['/keys'] })
export const ParametersParamsSchema = Schema.Unknown
export const IndexNameParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'],
})
export const ObjectIDParamsSchema = ObjectIDSchema
export const GetVersionParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const ForwardToReplicasParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ParametersObjectIDParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['synonymID'],
})
export const ReplaceExistingSynonymsParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const KeyStringParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ALGOLIA_API_KEY'],
})
export const ObjectIDRuleParamsSchema = RuleIDSchema
export const ClearExistingRulesParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const DictionaryNameParamsSchema = DictionaryTypeSchema
export const PageParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === 'null' ? null : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.NullOr(
      Schema.Union([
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
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    ),
  ),
).pipe(Schema.withDecodingDefaultType(Effect.succeed(null)))
export const HitsPerPageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const UserIDInHeaderParamsSchema = UserIDSchema
export const UserIDInPathParamsSchema = UserIDSchema

export const CorrelationIDHeaderSchema = Schema.String

export const AppIdSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'x-algolia-application-id',
  description: 'Your Algolia application ID.',
}
export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'x-algolia-api-key',
  description:
    "Your Algolia API key with the necessary permissions to make the request.\nPermissions are controlled through access control lists (ACL) and access restrictions.\nThe required ACL to make a request is listed in each endpoint's reference.\n",
}

export const BadRequestResponse = {
  description: 'Bad request or request arguments.',
  content: { 'application/json': { schema: ErrorBaseSchema } },
}
export const FeatureNotEnabledResponse = {
  description: 'This feature is not enabled on your Algolia account.',
  content: { 'application/json': { schema: ErrorBaseSchema } },
}
export const MethodNotAllowedResponse = {
  description: 'Method not allowed with this API key.',
  content: { 'application/json': { schema: ErrorBaseSchema } },
}
export const IndexNotFoundResponse = {
  description: 'Index not found.',
  content: { 'application/json': { schema: ErrorBaseSchema } },
}
export const DeletedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['taskID', 'deletedAt'].includes(key)),
          ),
        )
        .annotate({ description: 'Response, taskID, and deletion timestamp.' }),
    },
  },
}
export const UpdatedAtWithObjectIdResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          taskID: Schema.optionalKey(TaskIDSchema),
          updatedAt: Schema.optionalKey(UpdatedAtSchema),
          objectID: Schema.optionalKey(ObjectIDSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['taskID', 'updatedAt', 'objectID'].includes(key)),
          ),
        )
        .annotate({
          description: 'Response, taskID, unique object identifier, and an update timestamp.',
        }),
    },
  },
}
export const UpdatedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: { 'application/json': { schema: UpdatedAtResponseSchema } },
}
export const CreatedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: Schema.StructWithRest(Schema.Struct({ createdAt: CreatedAtSchema }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ])
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['createdAt'].includes(key)),
          ),
        )
        .annotate({ description: 'Response and creation timestamp.' }),
    },
  },
}
export const IndexInSameAppResponse = {
  description: 'Indices are in the same application. Use operationIndex instead.',
  content: { 'application/json': { schema: ErrorBaseSchema } },
}
export const IndexAlreadyExistsResponse = {
  description: 'Destination index already exists.',
  content: { 'application/json': { schema: ErrorBaseSchema } },
}

export const getPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.annotate({ jsonSchemaExamples: ['/keys'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ parameters: Schema.optionalKey(Schema.Unknown) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.annotate({ jsonSchemaExamples: ['/keys'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ parameters: Schema.optionalKey(Schema.Unknown) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.annotate({ jsonSchemaExamples: ['/keys'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ parameters: Schema.optionalKey(Schema.Unknown) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deletePathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.annotate({ jsonSchemaExamples: ['/keys'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ parameters: Schema.optionalKey(Schema.Unknown) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const post1IndexesIndexNameQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchParamsSchema),
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})

export const post1IndexesQueriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        requests: Schema.Array(SearchQuerySchema),
        strategy: Schema.optionalKey(SearchStrategySchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['requests', 'strategy'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ results: Schema.Array(SearchResultSchema) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['results'].includes(key))),
    ),
  ),
})

export const post1IndexesIndexNameFacetsFacetNameQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      facetName: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        params: Schema.optionalKey(ParamsAsStringSchema),
        facetQuery: Schema.optionalKey(FacetQuerySchema),
        maxFacetHits: Schema.optionalKey(MaxFacetHitsSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['params', 'facetQuery', 'maxFacetHits'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(SearchForFacetValuesResponseSchema),
})

export const post1IndexesIndexNameBrowseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BrowseParamsSchema),
  response: Schema.toStandardSchemaV1(BrowseResponseSchema),
})

export const post1IndexesIndexNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        createdAt: CreatedAtSchema,
        taskID: TaskIDSchema,
        objectID: Schema.optionalKey(ObjectIDSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['createdAt', 'taskID', 'objectID'].includes(key)),
      ),
    ),
  ),
})

export const delete1IndexesIndexNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['taskID', 'deletedAt'].includes(key)),
        ),
      )
      .annotate({ description: 'Response, taskID, and deletion timestamp.' }),
  ),
})

export const get1IndexesIndexNameObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: ObjectIDSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributesToRetrieve: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'The requested record.' }),
  ),
})

export const put1IndexesIndexNameObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: ObjectIDSchema,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        taskID: Schema.optionalKey(TaskIDSchema),
        updatedAt: Schema.optionalKey(UpdatedAtSchema),
        objectID: Schema.optionalKey(ObjectIDSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['taskID', 'updatedAt', 'objectID'].includes(key)),
        ),
      )
      .annotate({
        description: 'Response, taskID, unique object identifier, and an update timestamp.',
      }),
  ),
})

export const delete1IndexesIndexNameObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: ObjectIDSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['taskID', 'deletedAt'].includes(key)),
        ),
      )
      .annotate({ description: 'Response, taskID, and deletion timestamp.' }),
  ),
})

export const post1IndexesIndexNameDeleteByQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeleteByParamsSchema),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const post1IndexesIndexNameClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const post1IndexesIndexNameObjectIDPartialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: ObjectIDSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      createIfNotExists: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Attributes to update.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        taskID: Schema.optionalKey(TaskIDSchema),
        updatedAt: Schema.optionalKey(UpdatedAtSchema),
        objectID: Schema.optionalKey(ObjectIDSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['taskID', 'updatedAt', 'objectID'].includes(key)),
        ),
      )
      .annotate({
        description: 'Response, taskID, unique object identifier, and an update timestamp.',
      }),
  ),
})

export const post1IndexesIndexNameBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchWriteParamsSchema),
  response: Schema.toStandardSchemaV1(BatchResponseSchema),
})

export const post1IndexesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        requests: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              action: ActionSchema,
              body: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'Operation arguments (varies with specified `action`).',
                }),
              ),
              indexName: IndexNameSchema,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['action', 'body', 'indexName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['requests'].includes(key))),
      )
      .annotate({ description: 'Batch parameters.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        taskID: Schema.Record(Schema.String, TaskIDSchema).annotate({
          description: 'Task IDs. One for each index.',
        }),
        objectIDs: ObjectIDsSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['taskID', 'objectIDs'].includes(key)),
      ),
    ),
  ),
})

export const post1IndexesObjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        requests: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              attributesToRetrieve: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                  jsonSchemaExamples: [['author', 'title', 'content']],
                }),
              ),
              objectID: Schema.String.annotate({
                description: 'Object ID for the record to retrieve.',
                jsonSchemaExamples: ['product-1'],
              }),
              indexName: Schema.String.annotate({
                description: 'Index from which to retrieve the records.',
                jsonSchemaExamples: ['books'],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['attributesToRetrieve', 'objectID', 'indexName'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'Request body for retrieving records.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['requests'].includes(key))),
      )
      .annotate({ description: 'Request parameters.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'An optional status message.',
            jsonSchemaExamples: ['Index INDEX_NAME does not exist.'],
          }),
        ),
        results: Schema.Array(
          Schema.NullOr(Schema.Struct({})).annotate({
            description:
              "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
          }),
        ).annotate({ description: 'Retrieved records.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['message', 'results'].includes(key)),
      ),
    ),
  ),
})

export const get1IndexesIndexNameSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      getVersion: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(SettingsResponseSchema),
})

export const put1IndexesIndexNameSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(IndexSettingsSchema),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const get1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SynonymHitSchema),
})

export const put1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(SynonymHitSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['taskID', 'updatedAt', 'id'].includes(key)),
      ),
    ),
  ),
})

export const delete1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['taskID', 'deletedAt'].includes(key)),
        ),
      )
      .annotate({ description: 'Response, taskID, and deletion timestamp.' }),
  ),
})

export const post1IndexesIndexNameSynonymsBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
      replaceExistingSynonyms: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(SynonymHitsSchema),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const post1IndexesIndexNameSynonymsClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const post1IndexesIndexNameSynonymsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: Schema.optionalKey(QuerySchema),
        type: Schema.optionalKey(SynonymTypeSchema),
        page: Schema.optionalKey(PageSchema),
        hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['query', 'type', 'page', 'hitsPerPage'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(SearchSynonymsResponseSchema),
})

export const get1KeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        keys: Schema.Array(GetApiKeyResponseSchema).annotate({ description: 'API keys.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['keys'].includes(key))),
    ),
  ),
})

export const post1KeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiKeySchema),
  response: Schema.toStandardSchemaV1(AddApiKeyResponseSchema),
})

export const get1KeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
  ),
  response: Schema.toStandardSchemaV1(GetApiKeyResponseSchema),
})

export const put1KeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
  ),
  json: Schema.toStandardSchemaV1(ApiKeySchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ key: KeyStringSchema, updatedAt: UpdatedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['key', 'updatedAt'].includes(key)),
      ),
    ),
  ),
})

export const delete1KeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ deletedAt: DeletedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['deletedAt'].includes(key))),
    ),
  ),
})

export const post1KeysKeyRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
  ),
  response: Schema.toStandardSchemaV1(AddApiKeyResponseSchema),
})

export const get1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: RuleIDSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(RuleSchema),
})

export const put1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: RuleIDSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(RuleSchema),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const delete1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      objectID: RuleIDSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const post1IndexesIndexNameRulesBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
      clearExistingRules: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(
    Schema.Array(RuleSchema).annotate({ description: 'Rules to add or replace.' }),
  ),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const post1IndexesIndexNameRulesClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forwardToReplicas: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const post1IndexesIndexNameRulesSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: Schema.optionalKey(ParametersQuerySchema),
        anchoring: Schema.optionalKey(AnchoringSchema),
        context: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Only return rules that match the context (exact match).',
            jsonSchemaExamples: ['mobile'],
          }),
        ),
        page: Schema.optionalKey(ParametersPageSchema),
        hitsPerPage: Schema.optionalKey(ParametersHitsPerPageSchema),
        enabled: Schema.Union([
          Schema.Boolean.annotate({
            description:
              'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
          }),
          Schema.Null,
        ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['query', 'anchoring', 'context', 'page', 'hitsPerPage', 'enabled'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Rules search parameters.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        hits: Schema.Array(RuleSchema).annotate({
          description: 'Rules that matched the search criteria.',
        }),
        nbHits: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of rules that matched the search criteria.',
        }),
        page: Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page.' }),
        nbPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['hits', 'nbHits', 'page', 'nbPages'].includes(key)),
      ),
    ),
  ),
})

export const post1DictionariesDictionaryNameBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dictionaryName: DictionaryTypeSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        clearExistingDictionaryEntries: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
        }),
        requests: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({ action: DictionaryActionSchema, body: DictionaryEntrySchema }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['action', 'body'].includes(key)),
            ),
          ),
        ).annotate({ description: 'List of additions and deletions to your dictionaries.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['clearExistingDictionaryEntries', 'requests'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Request body for updating dictionary entries.' }),
  ),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const post1DictionariesDictionaryNameSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dictionaryName: DictionaryTypeSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: QuerySchema,
        page: Schema.optionalKey(PageSchema),
        hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
        language: Schema.optionalKey(SupportedLanguageSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['query', 'page', 'hitsPerPage', 'language'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Search parameter.' }),
  ),
  response: Schema.toStandardSchemaV1(SearchDictionaryEntriesResponseSchema),
})

export const get1DictionariesSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ disableStandardEntries: StandardEntriesSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['disableStandardEntries'].includes(key)),
      ),
    ),
  ),
})

export const put1DictionariesSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ disableStandardEntries: StandardEntriesSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['disableStandardEntries'].includes(key)),
        ),
      )
      .annotate({
        description: 'Turn on or off the built-in Algolia stop words for a specific language.\n',
      }),
  ),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const get1DictionariesLanguagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, LanguagesSchema)),
})

export const get1ClustersMappingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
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
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
      hitsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      userIDs: Schema.Array(UserIdSchema).annotate({ description: 'User IDs.' }),
    }).annotate({ description: 'User ID data.' }),
  ),
})

export const post1ClustersMappingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-algolia-user-id': UserIDSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ cluster: ClusterNameSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['cluster'].includes(key))),
      )
      .annotate({ description: 'Assign userID parameters.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ createdAt: CreatedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['createdAt'].includes(key)),
        ),
      )
      .annotate({ description: 'Response and creation timestamp.' }),
  ),
})

export const post1ClustersMappingBatchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-algolia-user-id': UserIDSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        cluster: ClusterNameSchema,
        users: Schema.Array(Schema.String).annotate({
          description: 'User IDs to assign.',
          jsonSchemaExamples: [['einstein', 'bohr', 'feynman']],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['cluster', 'users'].includes(key)),
        ),
      )
      .annotate({ description: 'Assign userID parameters.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ createdAt: CreatedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['createdAt'].includes(key)),
        ),
      )
      .annotate({ description: 'Response and creation timestamp.' }),
  ),
})

export const get1ClustersMappingTopHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      topUsers: Schema.Array(Schema.Record(Schema.String, Schema.Array(UserIdSchema))).annotate({
        description:
          'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
      }),
    }).annotate({ description: 'User IDs and clusters.' }),
  ),
})

export const get1ClustersMappingUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: UserIDSchema })),
  response: Schema.toStandardSchemaV1(UserIdSchema),
})

export const delete1ClustersMappingUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userID: UserIDSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ deletedAt: DeletedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['deletedAt'].includes(key))),
    ),
  ),
})

export const get1ClustersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      topUsers: Schema.Array(ClusterNameSchema).annotate({
        description:
          'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
      }),
    }).annotate({ description: 'Clusters.' }),
  ),
})

export const post1ClustersMappingSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: Schema.String,
        clusterName: Schema.optionalKey(ClusterNameSchema),
        page: Schema.optionalKey(PageSchema),
        hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['query', 'clusterName', 'page', 'hitsPerPage'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'OK' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      hits: Schema.Array(
        Schema.Struct({
          userID: UserIDSchema,
          clusterName: ClusterNameSchema,
          nbRecords: NbRecordsSchema,
          dataSize: DataSizeSchema,
          objectID: Schema.String.annotate({
            description: 'userID of the requested user. Same as userID.',
          }),
          _highlightResult: Schema.Struct({
            userID: HighlightResultSchema,
            clusterName: HighlightResultSchema,
          }),
        }),
      ).annotate({ description: 'User objects that match the query.' }),
      nbHits: NbHitsSchema,
      page: PageSchema,
      hitsPerPage: ParametersHitsPerPageSchema,
      updatedAt: UpdatedAtSchema,
    }).annotate({ description: 'userIDs data.' }),
  ),
})

export const get1ClustersMappingPendingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      getClusters: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        pending: Schema.Boolean.annotate({
          description: 'Whether there are clusters undergoing migration, creation, or deletion.',
        }),
        clusters: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
            description: 'Cluster pending mapping state: migrating, creating, deleting.\n',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['pending', 'clusters'].includes(key)),
      ),
    ),
  ),
})

export const get1SecuritySourcesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SourcesSchema),
})

export const put1SecuritySourcesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourcesSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ updatedAt: UpdatedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['updatedAt'].includes(key))),
    ),
  ),
})

export const post1SecuritySourcesAppendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ createdAt: CreatedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ])
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['createdAt'].includes(key)),
        ),
      )
      .annotate({ description: 'Response and creation timestamp.' }),
  ),
})

export const delete1SecuritySourcesSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ source: Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.1/32'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ deletedAt: DeletedAtSchema }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['deletedAt'].includes(key))),
    ),
  ),
})

export const get1LogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      indexName: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      type: Schema.Literals(['all', 'query', 'build', 'error']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        logs: Schema.Array(
          Schema.Struct({
            cid: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
                jsonSchemaExamples: ['MyAppl-1tMcE-a7BqLm2Pd0Z'],
              }),
            ),
            timestamp: Schema.String.annotate({
              description: 'Date and time of the API request, in RFC 3339 format.',
              jsonSchemaExamples: ['2023-03-08T12:34:56Z'],
            }),
            method: Schema.String.annotate({
              description: 'HTTP method of the request.',
              jsonSchemaExamples: ['GET'],
            }),
            answer_code: Schema.String.annotate({
              description: 'HTTP status code of the response.',
              jsonSchemaExamples: ['200'],
            }),
            query_body: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description: 'Request body.',
              jsonSchemaExamples: [
                '{\\n \\"requests\\": [\\n  {\\n   \\"indexName\\": \\"best_buy\\",\\n   \\"params\\": \\"query=&hitsPerPage=10&page=0&attributesToRetrieve=*&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&getRankingInfo=1&facets=%5B%22brand%22%2C%22categories%22%2C%22free_shipping%22%2C%22type%22%5D&tagFilters=\\"\\n  }\\n ]\\n}\\n',
              ],
            }),
            answer: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description: 'Response body.',
              jsonSchemaExamples: [
                '\'n{\\n "results": [\\n  {\\n   "hits": [\\n    {\\n     "name": "Amazon - Fire TV Stick",\\n     "description": "Amazon Fire TV Stick connects to your TV\'s HDMI port. Just grab and go to enjoy Netflix, Prime Instant Video, Hulu Plus, YouTube.com, music, and much more.",\\n     "brand": "Amazon",\\n     "categories": [\\n      "TV & Home Theater",\\n      "Streaming Media Players"\\n     ],\\n     "hierarchicalCategories": {\\n      "lvl0": "TV & Home Theater",\\n      "lvl1": "TV & Home Theater > Streaming Media Players"\\n     },\\n     "type": "Streaming media player",\\n     "price": 39.99,\\n     "price_range": "1 }\\n   ]\\n  }\\n ]\\n}\'\n',
              ],
            }),
            url: Schema.String.annotate({
              description: 'URL of the API endpoint.',
              jsonSchemaExamples: ['/1/indexes'],
            }),
            ip: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({
              description: 'IP address of the client that performed the request.',
              jsonSchemaExamples: ['93.184.216.34'],
            }),
            query_headers: Schema.String.annotate({
              description: 'Request headers (API keys are obfuscated).',
              jsonSchemaExamples: [
                'User-Agent: curl/7.24.0 (x86_64-apple-darwin12.0) libcurl/7.24.0 OpenSSL/0.9.8x zlib/1.2.5\\nHost: example.com\\nAccept: */*\\nContent-Type: application/json; charset=utf-8\\nX-Algolia-API-Key: 20f***************************\\nX-Algolia-Application-Id: MyApplicationID\\n',
              ],
            }),
            sha1: Schema.String.annotate({
              description: 'SHA1 signature of the log entry.',
              jsonSchemaExamples: ['26c53bd7e38ca71f4741b71994cd94a600b7ac68'],
            }),
            nb_api_calls: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Number of API requests.',
                jsonSchemaExamples: ['1'],
              }),
            ),
            processing_time_ms: Schema.String.annotate({
              description:
                "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
              jsonSchemaExamples: ['2'],
            }),
            index: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Index targeted by the query.',
                jsonSchemaExamples: ['products'],
              }),
            ),
            query_params: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Query parameters sent with the request.',
                jsonSchemaExamples: ['query=georgia&attributesToRetrieve=name,city,country'],
              }),
            ),
            query_nb_hits: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Number of search results (hits) returned for the query.',
                jsonSchemaExamples: ['1'],
              }),
            ),
            inner_queries: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  index_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Index targeted by the query.',
                      jsonSchemaExamples: ['products'],
                    }),
                  ),
                  user_token: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'A user identifier.',
                      jsonSchemaExamples: ['93.189.166.128'],
                    }),
                  ),
                  query_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Unique query identifier.',
                      jsonSchemaExamples: ['96f59a3145dd9bd8963dc223950507c8'],
                    }),
                  ),
                }),
              ).annotate({ description: 'Queries performed for the given request.' }),
            ),
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['logs'].includes(key))),
    ),
  ),
})

export const get1TaskTaskIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      taskID: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [1506303845001] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTaskResponseSchema),
})

export const get1IndexesIndexNameTaskTaskIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
      taskID: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [1506303845001] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTaskResponseSchema),
})

export const post1IndexesIndexNameOperationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        operation: OperationTypeSchema,
        destination: IndexNameSchema,
        scope: Schema.optionalKey(
          Schema.Array(ScopeTypeSchema).annotate({
            description:
              '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['operation', 'destination', 'scope'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(UpdatedAtResponseSchema),
})

export const get1IndexesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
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
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
      hitsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListIndicesResponseSchema),
})

export const getWaitForApiKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String,
      operation: ApiKeyOperationSchema,
      apiKey: Schema.StructWithRest(
        Schema.Struct({
          acl: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(AclSchema)),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
              jsonSchemaExamples: [['search', 'addObject']],
            }),
          description: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ).annotate({
            description: 'Description of an API key to help you identify this API key.',
            jsonSchemaExamples: ['Used for indexing by the CLI'],
          }),
          indexes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
              jsonSchemaExamples: [['dev_*', 'prod_en_products']],
            }),
          maxHitsPerQuery: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({
              description:
                'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
            }),
          maxQueriesPerIPPerHour: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({
              description:
                "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
            }),
          queryParameters: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ).annotate({
            description:
              'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
            jsonSchemaExamples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
          }),
          referers: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
              jsonSchemaExamples: [['*algolia.com*']],
            }),
          validity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({
              description:
                "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
              jsonSchemaExamples: [86400],
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'acl',
                'description',
                'indexes',
                'maxHitsPerQuery',
                'maxQueriesPerIPPerHour',
                'queryParameters',
                'referers',
                'validity',
              ].includes(key),
            ),
          ),
        )
        .annotate({ description: 'API key object.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetApiKeyResponseSchema),
})

export const getWaitForTaskHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      taskID: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTaskResponseSchema),
})

export const getWaitForAppTaskHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      taskID: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTaskResponseSchema),
})

export const getBrowseObjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      browseParams: (() => {
        const M0 = Schema.StructWithRest(
          Schema.Struct({
            query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))).annotate({
              description: 'Search query.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['query'].includes(key)),
            ),
          )
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.StructWithRest(
                  Schema.Struct({
                    similarQuery: Schema.String.pipe(
                      Schema.withDecodingDefaultType(Effect.succeed('')),
                    ).annotate({
                      description:
                        'Keywords to be used instead of the search query to conduct a more broader search.\nUsing the `similarQuery` parameter changes other settings\n- `queryType` is set to `prefixNone`.\n- `removeStopWords` is set to true.\n- `words` is set as the first ranking criterion.\n- All remaining words are treated as `optionalWords`.\nSince the `similarQuery` is supposed to do a broad search, they usually return many results.\nCombine it with `filters` to narrow down the list of results.\n',
                      jsonSchemaExamples: ['comedy drama crime Macy Buscemi'],
                    }),
                    filters: Schema.optionalKey(FiltersSchema),
                    facetFilters: Schema.optionalKey(
                      Schema.Union([
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(FacetFiltersSchema)),
                        ),
                        Schema.String,
                      ]).annotate({
                        description:
                          "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
                        jsonSchemaExamples: [
                          [['category:Book', 'category:-Movie'], 'author:John Doe'],
                        ],
                      }),
                    ),
                    optionalFilters: Schema.optionalKey(
                      Schema.Union([
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(OptionalFiltersSchema)),
                        ),
                        Schema.String,
                      ]).annotate({
                        description:
                          "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
                        jsonSchemaExamples: [['category:Book', 'author:John Doe']],
                      }),
                    ),
                    numericFilters: Schema.optionalKey(
                      Schema.Union([
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(NumericFiltersSchema)),
                        ),
                        Schema.String,
                      ]).annotate({
                        description:
                          'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
                        jsonSchemaExamples: [
                          [['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000'],
                        ],
                      }),
                    ),
                    tagFilters: Schema.optionalKey(
                      Schema.Union([
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(TagFiltersSchema)),
                        ),
                        Schema.String,
                      ]).annotate({
                        description:
                          "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
                        jsonSchemaExamples: [[['Book', 'Movie'], 'SciFi']],
                      }),
                    ),
                    sumOrFiltersScores: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
                      }),
                    restrictSearchableAttributes: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
                        jsonSchemaExamples: [['title', 'author']],
                      }),
                    facets: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
                        jsonSchemaExamples: [['*']],
                      }),
                    facetingAfterDistinct: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
                      }),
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
                      .annotate({ description: 'Page of search results to retrieve.' }),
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
                        .check(Schema.isInt())
                        .annotate({ description: 'Position of the first hit to retrieve.' }),
                    ),
                    length: Schema.optionalKey(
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
                        .check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1000),
                        )
                        .annotate({
                          description:
                            'Number of hits to retrieve (used in combination with `offset`).',
                        }),
                    ),
                    aroundLatLng: Schema.String.pipe(
                      Schema.withDecodingDefaultType(Effect.succeed('')),
                    ).annotate({
                      description:
                        'Coordinates for the center of a circle, expressed as a comma-separated string of latitude and longitude.\n\nOnly records included within a circle around this central location are included in the results.\nThe radius of the circle is determined by the `aroundRadius` and `minimumAroundRadius` settings.\nThis parameter is ignored if you also specify `insidePolygon` or `insideBoundingBox`.\n',
                      jsonSchemaExamples: ['40.71,-74.01'],
                    }),
                    aroundLatLngViaIP: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          "Whether to obtain the coordinates from the request's IP address.",
                      }),
                    aroundRadius: Schema.optionalKey(
                      Schema.Union([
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                          .annotate({
                            description:
                              'Maximum search radius around a central location in meters.',
                          }),
                        AroundRadiusAllSchema,
                      ]).annotate({
                        description:
                          'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
                      }),
                    ),
                    aroundPrecision: Schema.Union([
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
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
                        .annotate({
                          description:
                            'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
                        }),
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              from: Schema.optionalKey(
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
                                  .check(Schema.isInt())
                                  .annotate({
                                    description:
                                      'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                                    jsonSchemaExamples: [20],
                                  }),
                              ),
                              value: Schema.optionalKey(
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
                                  .check(Schema.isInt())
                                  .annotate({
                                    description:
                                      'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                                  }),
                              ),
                            }).annotate({
                              description:
                                'Range object with lower and upper values in meters to define custom ranges.',
                            }),
                          ),
                        ),
                      ),
                    ]).annotate({
                      description:
                        'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
                    }),
                    minimumAroundRadius: Schema.optionalKey(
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
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                        .annotate({
                          description:
                            "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
                        }),
                    ),
                    insideBoundingBox: Schema.optionalKey(
                      Schema.Union([
                        Schema.String,
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Null),
                        ),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ).check(Schema.isBetweenLength(4, 4)),
                                ),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
                          jsonSchemaExamples: [
                            [
                              [47.3165, 4.9665, 47.3424, 5.0201],
                              [40.9234, 2.1185, 38.643, 1.9916],
                            ],
                          ],
                        }),
                      ]),
                    ),
                    insidePolygon: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ).check(Schema.isMinLength(6), Schema.isMaxLength(20000)),
                              ),
                            ),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
                        jsonSchemaExamples: [
                          [
                            [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
                            [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
                          ],
                        ],
                      }),
                    ),
                    naturalLanguages: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(SupportedLanguageSchema)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
                      }),
                    ruleContexts: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
                        jsonSchemaExamples: [['mobile']],
                      }),
                    personalizationImpact: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
                      .annotate({
                        description:
                          'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
                      }),
                    userToken: Schema.optionalKey(UserTokenSchema),
                    getRankingInfo: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Whether the search response should include detailed ranking information.',
                      }),
                    synonyms: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                      .annotate({
                        description:
                          "Whether to take into account an index's synonyms for this search.",
                      }),
                    clickAnalytics: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
                      }),
                    analytics: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                      .annotate({
                        description: 'Whether this search will be included in Analytics.',
                      }),
                    analyticsTags: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
                      }),
                    percentileComputation: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                      .annotate({
                        description:
                          'Whether to include this search when calculating processing-time percentiles.',
                      }),
                    enableABTest: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                      .annotate({ description: 'Whether to enable A/B testing for this search.' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'similarQuery',
                        'filters',
                        'facetFilters',
                        'optionalFilters',
                        'numericFilters',
                        'tagFilters',
                        'sumOrFiltersScores',
                        'restrictSearchableAttributes',
                        'facets',
                        'facetingAfterDistinct',
                        'page',
                        'offset',
                        'length',
                        'aroundLatLng',
                        'aroundLatLngViaIP',
                        'aroundRadius',
                        'aroundPrecision',
                        'minimumAroundRadius',
                        'insideBoundingBox',
                        'insidePolygon',
                        'naturalLanguages',
                        'ruleContexts',
                        'personalizationImpact',
                        'userToken',
                        'getRankingInfo',
                        'synonyms',
                        'clickAnalytics',
                        'analytics',
                        'analyticsTags',
                        'percentileComputation',
                        'enableABTest',
                      ].includes(key),
                    ),
                  ),
                ),
              )(input),
            ),
          )
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.StructWithRest(
                  Schema.Struct({
                    attributesToRetrieve: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(['*'])))
                      .annotate({
                        description:
                          'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
                        jsonSchemaExamples: [['author', 'title', 'content']],
                      }),
                    ranking: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(
                        Schema.withDecodingDefaultType(
                          Effect.succeed([
                            'typo',
                            'geo',
                            'words',
                            'filters',
                            'proximity',
                            'attribute',
                            'exact',
                            'custom',
                          ]),
                        ),
                      )
                      .annotate({
                        description:
                          'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
                      }),
                    relevancyStrictness: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
                      .annotate({
                        description:
                          "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
                        jsonSchemaExamples: [90],
                      }),
                    attributesToHighlight: Schema.optionalKey(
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
                      ).annotate({
                        description:
                          'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
                        jsonSchemaExamples: [['author', 'title', 'conten', 'content']],
                      }),
                    ),
                    attributesToSnippet: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
                        jsonSchemaExamples: [['content:80', 'description']],
                      }),
                    highlightPreTag: Schema.String.pipe(
                      Schema.withDecodingDefaultType(Effect.succeed('<em>')),
                    ).annotate({
                      description:
                        'HTML tag to insert before the highlighted parts in all highlighted results and snippets.',
                    }),
                    highlightPostTag: Schema.String.pipe(
                      Schema.withDecodingDefaultType(Effect.succeed('</em>')),
                    ).annotate({
                      description:
                        'HTML tag to insert after the highlighted parts in all highlighted results and snippets.',
                    }),
                    snippetEllipsisText: Schema.String.pipe(
                      Schema.withDecodingDefaultType(Effect.succeed('…')),
                    ).annotate({
                      description:
                        'String used as an ellipsis indicator when a snippet is truncated.',
                    }),
                    restrictHighlightAndSnippetArrays: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
                      }),
                    hitsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(1000),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
                      .annotate({ description: 'Number of hits per page.' }),
                    minWordSizefor1Typo: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(4)))
                      .annotate({
                        description:
                          'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                      }),
                    minWordSizefor2Typos: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
                      .check(Schema.isInt())
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(8)))
                      .annotate({
                        description:
                          'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                      }),
                    typoTolerance: Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({
                          description:
                            'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
                        }),
                      TypoToleranceEnumSchema,
                    ]).annotate({
                      description:
                        'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
                    }),
                    allowTyposOnNumericTokens: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                      .annotate({
                        description:
                          'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
                      }),
                    disableTypoToleranceOnAttributes: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
                        jsonSchemaExamples: [['sku']],
                      }),
                    ignorePlurals: Schema.Union([
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(SupportedLanguageSchema)),
                      ).annotate({
                        description:
                          'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
                      }),
                      BooleanStringSchema,
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
                        }),
                    ]).annotate({
                      description:
                        'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
                      jsonSchemaExamples: [['ca', 'es']],
                    }),
                    removeStopWords: Schema.Union([
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(SupportedLanguageSchema)),
                      ).annotate({
                        description:
                          'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
                      }),
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
                        }),
                    ]).annotate({
                      description:
                        'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
                      jsonSchemaExamples: [['ca', 'es']],
                    }),
                    queryLanguages: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(SupportedLanguageSchema)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
                        jsonSchemaExamples: [['es']],
                      }),
                    decompoundQuery: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                      .annotate({
                        description:
                          "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
                      }),
                    enableRules: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                      .annotate({ description: 'Whether to enable rules.' }),
                    enablePersonalization: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({ description: 'Whether to enable Personalization.' }),
                    queryType: Schema.Literals(['prefixLast', 'prefixAll', 'prefixNone'])
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed('prefixLast')))
                      .annotate({
                        description:
                          'Determines if and how query words are interpreted as prefixes.\n\nBy default, only the last query word is treated as a prefix (`prefixLast`).\nTo turn off prefix search, use `prefixNone`.\nAvoid `prefixAll`, which treats all query words as prefixes.\nThis might lead to counterintuitive results and makes your search slower.\n\nFor more information, see [Prefix searching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/prefix-searching).\n',
                      }),
                    removeWordsIfNoResults: Schema.Literals([
                      'none',
                      'lastWords',
                      'firstWords',
                      'allOptional',
                    ])
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed('none')))
                      .annotate({
                        description:
                          "Strategy for removing words from the query when it doesn't return any results.\nThis helps to avoid returning empty search results.\n\n- `none`.\n  No words are removed when a query doesn't return results.\n\n- `lastWords`.\n  Treat the last (then second to last, then third to last) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `firstWords`.\n  Treat the first (then second, then third) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `allOptional`.\n  Treat all words as optional.\n\nFor more information, see [Remove words to improve results](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/in-depth/why-use-remove-words-if-no-results).\n",
                        jsonSchemaExamples: ['firstWords'],
                      }),
                    mode: Schema.Literals(['neuralSearch', 'keywordSearch'])
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed('keywordSearch')))
                      .annotate({
                        description:
                          'Search mode the index will use to query for results.\n\nThis setting only applies to indices, for which Algolia enabled NeuralSearch for you.\n',
                      }),
                    semanticSearch: Schema.optionalKey(
                      Schema.Struct({
                        eventSources: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
                                Schema.Union([
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                  ).annotate({
                                    description:
                                      'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
                                  }),
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) => (input === 'null' ? null : input),
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Null),
                                  ),
                                ]),
                              ),
                            ),
                          ),
                        ),
                      }).annotate({
                        description:
                          'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
                      }),
                    ),
                    advancedSyntax: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
                      }),
                    optionalWords: Schema.Union([
                      Schema.String,
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Null),
                      ),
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
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
                          jsonSchemaExamples: [['blue', 'iphone case']],
                        }),
                    ]).annotate({
                      description:
                        'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
                    }),
                    disableExactOnAttributes: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                      .annotate({
                        description:
                          'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
                        jsonSchemaExamples: [['description']],
                      }),
                    exactOnSingleWordQuery: Schema.Literals(['attribute', 'none', 'word'])
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed('attribute')))
                      .annotate({
                        description:
                          'Determines how the [Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes) is computed when the search query has only one word.\n\n- `attribute`.\n  The Exact ranking criterion is 1 if the query word and attribute value are the same.\n  For example, a search for "road" will match the value "road", but not "road trip".\n\n- `none`.\n  The Exact ranking criterion is ignored on single-word searches.\n\n- `word`.\n  The Exact ranking criterion is 1 if the query word is found in the attribute value.\n  The query word must have at least 3 characters and must not be a stop word.\n  Only exact matches will be highlighted,\n  partial and prefix matches won\'t.\n',
                      }),
                    alternativesAsExact: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(AlternativesAsExactSchema)),
                    )
                      .pipe(
                        Schema.withDecodingDefaultType(
                          Effect.succeed(['ignorePlurals', 'singleWordSynonym']),
                        ),
                      )
                      .annotate({
                        description:
                          'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
                      }),
                    advancedSyntaxFeatures: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(AdvancedSyntaxFeaturesSchema)),
                    )
                      .pipe(
                        Schema.withDecodingDefaultType(
                          Effect.succeed(['exactPhrase', 'excludeWords']),
                        ),
                      )
                      .annotate({
                        description:
                          'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
                      }),
                    distinct: Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
                        }),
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
                        .check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(4),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
                        .annotate({
                          description:
                            "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
                        }),
                    ]).annotate({
                      description:
                        'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
                      jsonSchemaExamples: [1],
                    }),
                    replaceSynonymsInHighlight: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
                      }),
                    minProximity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(7),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
                      .annotate({
                        description:
                          'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
                      }),
                    responseFields: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(['*'])))
                      .annotate({
                        description:
                          "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
                      }),
                    maxValuesPerFacet: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
                      .annotate({
                        description: 'Maximum number of facet values to return for each facet.',
                      }),
                    sortFacetValuesBy: Schema.String.pipe(
                      Schema.withDecodingDefaultType(Effect.succeed('count')),
                    ).annotate({
                      description:
                        "Order in which to retrieve facet values.\n- `count`.\n  Facet values are retrieved by decreasing count.\n  The count is the number of matching records containing this facet value.\n- `alpha`.\n  Retrieve facet values alphabetically.\nThis setting doesn't influence how facet values are displayed in your UI (see `renderingContent`).\nFor more information, see [facet value display](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/facet-display/js).\n",
                    }),
                    attributeCriteriaComputedByMinProximity: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
                      }),
                    attributeCriteriaComputedBy: Schema.Literals(['minProximity', 'best', 'sum'])
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed('best')))
                      .annotate({
                        description:
                          "Strategy for computing the Attribute ranking criterion.\nThis mainly affects multi-word queries with matches in more than one attribute.\n\nThe `ranking` setting decides whether `best` takes effect.\nWhen Attribute comes after Proximity, which is the default order, the engine always uses the `minProximity` strategy and ignores `best`.\nTo select `best`, move Attribute before Proximity in `ranking`.\nThe `sum` strategy applies in both orders.\n\n- `minProximity`.\n  Pick the best matching attribute from the attributes that form the best proximity score.\n  On an ordered attribute, the match position breaks ties.\n- `best`.\n  Pick the best matching attribute from all attributes that match any query word.\n  On an ordered attribute, the match position breaks ties.\n- `sum`.\n  Add up a score for every query word instead of picking one attribute.\n  Each word's score comes from the attribute it matched, and from its position in that attribute when the attribute is ordered.\n  A query word that matches nothing adds a large penalty.\n  A record with a lower total ranks higher.\n  A record therefore cannot rank high only because one word of a multi-word query matched a top attribute.\n  Use `sum` with short, relevant attributes, and set long-text attributes to unordered.\n",
                      }),
                    renderingContent: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          facetOrdering: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                facets: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      order: Schema.optionalKey(
                                        Schema.Unknown.pipe(
                                          Schema.decodeTo(
                                            Schema.Unknown,
                                            SchemaTransformation.transform<unknown, unknown>({
                                              decode: (input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              encode: (output) => output,
                                            }),
                                          ),
                                          Schema.decodeTo(Schema.Array(Schema.String)),
                                        ).annotate({
                                          description:
                                            'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                                        }),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  )
                                    .check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) => ['order'].includes(key)),
                                      ),
                                    )
                                    .annotate({ description: 'Order of facet names.' }),
                                ),
                                values: Schema.optionalKey(
                                  Schema.Record(
                                    Schema.String,
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        order: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ).annotate({
                                            description:
                                              'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                                          }),
                                        ),
                                        sortRemainingBy: Schema.optionalKey(SortRemainingBySchema),
                                        hide: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ).annotate({ description: 'Hide facet values.' }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['order', 'sortRemainingBy', 'hide'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ).annotate({
                                    description:
                                      'Order of facet values. One object for each facet.',
                                  }),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['facets', 'values'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({
                                description: 'Order of facet names and facet values in your UI.',
                              }),
                          ),
                          redirect: Schema.optionalKey(RedirectURLSchema),
                          widgets: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                banners: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            image: Schema.optionalKey(
                                              Schema.StructWithRest(
                                                Schema.Struct({
                                                  urls: Schema.optionalKey(
                                                    Schema.Unknown.pipe(
                                                      Schema.decodeTo(
                                                        Schema.Unknown,
                                                        SchemaTransformation.transform<
                                                          unknown,
                                                          unknown
                                                        >({
                                                          decode: (input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          encode: (output) => output,
                                                        }),
                                                      ),
                                                      Schema.decodeTo(
                                                        Schema.Array(BannerImageUrlSchema),
                                                      ),
                                                    ),
                                                  ),
                                                  title: Schema.optionalKey(Schema.String),
                                                }),
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              )
                                                .check(
                                                  Schema.makeFilter((input) =>
                                                    Object.keys(input).every((key) =>
                                                      ['urls', 'title'].includes(key),
                                                    ),
                                                  ),
                                                )
                                                .annotate({
                                                  description: 'Image to show inside a banner.',
                                                }),
                                            ),
                                            link: Schema.optionalKey(BannerLinkSchema),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        )
                                          .check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                ['image', 'link'].includes(key),
                                              ),
                                            ),
                                          )
                                          .annotate({
                                            description:
                                              'Banner with image and link to redirect users.',
                                          }),
                                      ),
                                    ),
                                  ).annotate({
                                    description:
                                      'Banners defined in the Merchandising Studio for a given search.',
                                  }),
                                ),
                                resultCard: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      enabled: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                        )
                                          .pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          )
                                          .annotate({
                                            description:
                                              'Whether to show the Result Card for the current search.',
                                          }),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  )
                                    .check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['enabled'].includes(key),
                                        ),
                                      ),
                                    )
                                    .annotate({
                                      description:
                                        'Agent Studio Result Card to display for a given search.',
                                    }),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['banners', 'resultCard'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({
                                description:
                                  'Widgets returned from any rules that are applied to the current search.',
                              }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['facetOrdering', 'redirect', 'widgets'].includes(key),
                            ),
                          ),
                        )
                        .annotate({
                          description:
                            'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
                        }),
                    ),
                    enableReRanking: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                      .annotate({
                        description:
                          'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
                      }),
                    reRankingApplyFilter: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(Schema.Array(ReRankingApplyFilterSchema)),
                          ),
                          Schema.String,
                        ]).annotate({
                          description:
                            'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Null),
                        ),
                      ]),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'attributesToRetrieve',
                        'ranking',
                        'relevancyStrictness',
                        'attributesToHighlight',
                        'attributesToSnippet',
                        'highlightPreTag',
                        'highlightPostTag',
                        'snippetEllipsisText',
                        'restrictHighlightAndSnippetArrays',
                        'hitsPerPage',
                        'minWordSizefor1Typo',
                        'minWordSizefor2Typos',
                        'typoTolerance',
                        'allowTyposOnNumericTokens',
                        'disableTypoToleranceOnAttributes',
                        'ignorePlurals',
                        'removeStopWords',
                        'queryLanguages',
                        'decompoundQuery',
                        'enableRules',
                        'enablePersonalization',
                        'queryType',
                        'removeWordsIfNoResults',
                        'mode',
                        'semanticSearch',
                        'advancedSyntax',
                        'optionalWords',
                        'disableExactOnAttributes',
                        'exactOnSingleWordQuery',
                        'alternativesAsExact',
                        'advancedSyntaxFeatures',
                        'distinct',
                        'replaceSynonymsInHighlight',
                        'minProximity',
                        'responseFields',
                        'maxValuesPerFacet',
                        'sortFacetValuesBy',
                        'attributeCriteriaComputedByMinProximity',
                        'attributeCriteriaComputedBy',
                        'renderingContent',
                        'enableReRanking',
                        'reRankingApplyFilter',
                      ].includes(key),
                    ),
                  ),
                ),
              )(input),
            ),
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.StructWithRest(
                  Schema.Struct({
                    allowReRankingOnPersonalization: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
                      }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['allowReRankingOnPersonalization'].includes(key),
                    ),
                  ),
                ),
              )(input),
            ),
          )
          .annotate({
            description:
              'Each parameter value, including the `query` must not be larger than 512 bytes.',
          })
        const M1 = CursorSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    }),
  ),
})

export const getGenerateSecuredApiKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parentApiKey: Schema.String,
      restrictions: Schema.StructWithRest(
        Schema.Struct({
          searchParams: Schema.StructWithRest(
            Schema.Struct({
              query: Schema.String.pipe(
                Schema.withDecodingDefaultType(Effect.succeed('')),
              ).annotate({ description: 'Search query.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['query'].includes(key)),
              ),
            )
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      similarQuery: Schema.String.pipe(
                        Schema.withDecodingDefaultType(Effect.succeed('')),
                      ).annotate({
                        description:
                          'Keywords to be used instead of the search query to conduct a more broader search.\nUsing the `similarQuery` parameter changes other settings\n- `queryType` is set to `prefixNone`.\n- `removeStopWords` is set to true.\n- `words` is set as the first ranking criterion.\n- All remaining words are treated as `optionalWords`.\nSince the `similarQuery` is supposed to do a broad search, they usually return many results.\nCombine it with `filters` to narrow down the list of results.\n',
                        jsonSchemaExamples: ['comedy drama crime Macy Buscemi'],
                      }),
                      filters: Schema.optionalKey(FiltersSchema),
                      facetFilters: Schema.optionalKey(
                        Schema.Union([
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(Schema.Array(FacetFiltersSchema)),
                          ),
                          Schema.String,
                        ]).annotate({
                          description:
                            "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
                          jsonSchemaExamples: [
                            [['category:Book', 'category:-Movie'], 'author:John Doe'],
                          ],
                        }),
                      ),
                      optionalFilters: Schema.optionalKey(
                        Schema.Union([
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(Schema.Array(OptionalFiltersSchema)),
                          ),
                          Schema.String,
                        ]).annotate({
                          description:
                            "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
                          jsonSchemaExamples: [['category:Book', 'author:John Doe']],
                        }),
                      ),
                      numericFilters: Schema.optionalKey(
                        Schema.Union([
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(Schema.Array(NumericFiltersSchema)),
                          ),
                          Schema.String,
                        ]).annotate({
                          description:
                            'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
                          jsonSchemaExamples: [
                            [['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000'],
                          ],
                        }),
                      ),
                      tagFilters: Schema.optionalKey(
                        Schema.Union([
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(Schema.Array(TagFiltersSchema)),
                          ),
                          Schema.String,
                        ]).annotate({
                          description:
                            "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
                          jsonSchemaExamples: [[['Book', 'Movie'], 'SciFi']],
                        }),
                      ),
                      sumOrFiltersScores: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
                        }),
                      restrictSearchableAttributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
                          jsonSchemaExamples: [['title', 'author']],
                        }),
                      facets: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
                          jsonSchemaExamples: [['*']],
                        }),
                      facetingAfterDistinct: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
                        }),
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
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
                        .annotate({ description: 'Page of search results to retrieve.' }),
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
                          .check(Schema.isInt())
                          .annotate({ description: 'Position of the first hit to retrieve.' }),
                      ),
                      length: Schema.optionalKey(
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
                          .check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1000),
                          )
                          .annotate({
                            description:
                              'Number of hits to retrieve (used in combination with `offset`).',
                          }),
                      ),
                      aroundLatLng: Schema.String.pipe(
                        Schema.withDecodingDefaultType(Effect.succeed('')),
                      ).annotate({
                        description:
                          'Coordinates for the center of a circle, expressed as a comma-separated string of latitude and longitude.\n\nOnly records included within a circle around this central location are included in the results.\nThe radius of the circle is determined by the `aroundRadius` and `minimumAroundRadius` settings.\nThis parameter is ignored if you also specify `insidePolygon` or `insideBoundingBox`.\n',
                        jsonSchemaExamples: ['40.71,-74.01'],
                      }),
                      aroundLatLngViaIP: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            "Whether to obtain the coordinates from the request's IP address.",
                        }),
                      aroundRadius: Schema.optionalKey(
                        Schema.Union([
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
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                            .annotate({
                              description:
                                'Maximum search radius around a central location in meters.',
                            }),
                          AroundRadiusAllSchema,
                        ]).annotate({
                          description:
                            'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
                        }),
                      ),
                      aroundPrecision: Schema.Union([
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
                          .check(Schema.isInt())
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
                          .annotate({
                            description:
                              'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
                          }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                from: Schema.optionalKey(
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
                                    .check(Schema.isInt())
                                    .annotate({
                                      description:
                                        'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                                      jsonSchemaExamples: [20],
                                    }),
                                ),
                                value: Schema.optionalKey(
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
                                    .check(Schema.isInt())
                                    .annotate({
                                      description:
                                        'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                                    }),
                                ),
                              }).annotate({
                                description:
                                  'Range object with lower and upper values in meters to define custom ranges.',
                              }),
                            ),
                          ),
                        ),
                      ]).annotate({
                        description:
                          'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
                      }),
                      minimumAroundRadius: Schema.optionalKey(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                          .annotate({
                            description:
                              "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
                          }),
                      ),
                      insideBoundingBox: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(Schema.Null),
                          ),
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      ),
                                    ).check(Schema.isBetweenLength(4, 4)),
                                  ),
                                ),
                              ),
                            ),
                          ).annotate({
                            description:
                              'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
                            jsonSchemaExamples: [
                              [
                                [47.3165, 4.9665, 47.3424, 5.0201],
                                [40.9234, 2.1185, 38.643, 1.9916],
                              ],
                            ],
                          }),
                        ]),
                      ),
                      insidePolygon: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ).check(Schema.isMinLength(6), Schema.isMaxLength(20000)),
                                ),
                              ),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
                          jsonSchemaExamples: [
                            [
                              [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
                              [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
                            ],
                          ],
                        }),
                      ),
                      naturalLanguages: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(SupportedLanguageSchema)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
                        }),
                      ruleContexts: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
                          jsonSchemaExamples: [['mobile']],
                        }),
                      personalizationImpact: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(100),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
                        .annotate({
                          description:
                            'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
                        }),
                      userToken: Schema.optionalKey(UserTokenSchema),
                      getRankingInfo: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            'Whether the search response should include detailed ranking information.',
                        }),
                      synonyms: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({
                          description:
                            "Whether to take into account an index's synonyms for this search.",
                        }),
                      clickAnalytics: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
                        }),
                      analytics: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({
                          description: 'Whether this search will be included in Analytics.',
                        }),
                      analyticsTags: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
                        }),
                      percentileComputation: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({
                          description:
                            'Whether to include this search when calculating processing-time percentiles.',
                        }),
                      enableABTest: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({
                          description: 'Whether to enable A/B testing for this search.',
                        }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'similarQuery',
                          'filters',
                          'facetFilters',
                          'optionalFilters',
                          'numericFilters',
                          'tagFilters',
                          'sumOrFiltersScores',
                          'restrictSearchableAttributes',
                          'facets',
                          'facetingAfterDistinct',
                          'page',
                          'offset',
                          'length',
                          'aroundLatLng',
                          'aroundLatLngViaIP',
                          'aroundRadius',
                          'aroundPrecision',
                          'minimumAroundRadius',
                          'insideBoundingBox',
                          'insidePolygon',
                          'naturalLanguages',
                          'ruleContexts',
                          'personalizationImpact',
                          'userToken',
                          'getRankingInfo',
                          'synonyms',
                          'clickAnalytics',
                          'analytics',
                          'analyticsTags',
                          'percentileComputation',
                          'enableABTest',
                        ].includes(key),
                      ),
                    ),
                  ),
                )(input),
              ),
            )
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      attributesToRetrieve: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['*'])))
                        .annotate({
                          description:
                            'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
                          jsonSchemaExamples: [['author', 'title', 'content']],
                        }),
                      ranking: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(
                          Schema.withDecodingDefaultType(
                            Effect.succeed([
                              'typo',
                              'geo',
                              'words',
                              'filters',
                              'proximity',
                              'attribute',
                              'exact',
                              'custom',
                            ]),
                          ),
                        )
                        .annotate({
                          description:
                            'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
                        }),
                      relevancyStrictness: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
                        .annotate({
                          description:
                            "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
                          jsonSchemaExamples: [90],
                        }),
                      attributesToHighlight: Schema.optionalKey(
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
                        ).annotate({
                          description:
                            'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
                          jsonSchemaExamples: [['author', 'title', 'conten', 'content']],
                        }),
                      ),
                      attributesToSnippet: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
                          jsonSchemaExamples: [['content:80', 'description']],
                        }),
                      highlightPreTag: Schema.String.pipe(
                        Schema.withDecodingDefaultType(Effect.succeed('<em>')),
                      ).annotate({
                        description:
                          'HTML tag to insert before the highlighted parts in all highlighted results and snippets.',
                      }),
                      highlightPostTag: Schema.String.pipe(
                        Schema.withDecodingDefaultType(Effect.succeed('</em>')),
                      ).annotate({
                        description:
                          'HTML tag to insert after the highlighted parts in all highlighted results and snippets.',
                      }),
                      snippetEllipsisText: Schema.String.pipe(
                        Schema.withDecodingDefaultType(Effect.succeed('…')),
                      ).annotate({
                        description:
                          'String used as an ellipsis indicator when a snippet is truncated.',
                      }),
                      restrictHighlightAndSnippetArrays: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
                        }),
                      hitsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(1000),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
                        .annotate({ description: 'Number of hits per page.' }),
                      minWordSizefor1Typo: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4)))
                        .annotate({
                          description:
                            'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                        }),
                      minWordSizefor2Typos: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(8)))
                        .annotate({
                          description:
                            'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                        }),
                      typoTolerance: Schema.Union([
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          )
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                          .annotate({
                            description:
                              'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
                          }),
                        TypoToleranceEnumSchema,
                      ]).annotate({
                        description:
                          'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
                      }),
                      allowTyposOnNumericTokens: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({
                          description:
                            'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
                        }),
                      disableTypoToleranceOnAttributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
                          jsonSchemaExamples: [['sku']],
                        }),
                      ignorePlurals: Schema.Union([
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(SupportedLanguageSchema)),
                        ).annotate({
                          description:
                            'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
                        }),
                        BooleanStringSchema,
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          )
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                          .annotate({
                            description:
                              "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
                          }),
                      ]).annotate({
                        description:
                          'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
                        jsonSchemaExamples: [['ca', 'es']],
                      }),
                      removeStopWords: Schema.Union([
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(SupportedLanguageSchema)),
                        ).annotate({
                          description:
                            'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
                        }),
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          )
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                          .annotate({
                            description:
                              'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
                          }),
                      ]).annotate({
                        description:
                          'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
                        jsonSchemaExamples: [['ca', 'es']],
                      }),
                      queryLanguages: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(SupportedLanguageSchema)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
                          jsonSchemaExamples: [['es']],
                        }),
                      decompoundQuery: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({
                          description:
                            "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
                        }),
                      enableRules: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({ description: 'Whether to enable rules.' }),
                      enablePersonalization: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({ description: 'Whether to enable Personalization.' }),
                      queryType: Schema.Literals(['prefixLast', 'prefixAll', 'prefixNone'])
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('prefixLast')))
                        .annotate({
                          description:
                            'Determines if and how query words are interpreted as prefixes.\n\nBy default, only the last query word is treated as a prefix (`prefixLast`).\nTo turn off prefix search, use `prefixNone`.\nAvoid `prefixAll`, which treats all query words as prefixes.\nThis might lead to counterintuitive results and makes your search slower.\n\nFor more information, see [Prefix searching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/prefix-searching).\n',
                        }),
                      removeWordsIfNoResults: Schema.Literals([
                        'none',
                        'lastWords',
                        'firstWords',
                        'allOptional',
                      ])
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('none')))
                        .annotate({
                          description:
                            "Strategy for removing words from the query when it doesn't return any results.\nThis helps to avoid returning empty search results.\n\n- `none`.\n  No words are removed when a query doesn't return results.\n\n- `lastWords`.\n  Treat the last (then second to last, then third to last) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `firstWords`.\n  Treat the first (then second, then third) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `allOptional`.\n  Treat all words as optional.\n\nFor more information, see [Remove words to improve results](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/in-depth/why-use-remove-words-if-no-results).\n",
                          jsonSchemaExamples: ['firstWords'],
                        }),
                      mode: Schema.Literals(['neuralSearch', 'keywordSearch'])
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('keywordSearch')))
                        .annotate({
                          description:
                            'Search mode the index will use to query for results.\n\nThis setting only applies to indices, for which Algolia enabled NeuralSearch for you.\n',
                        }),
                      semanticSearch: Schema.optionalKey(
                        Schema.Struct({
                          eventSources: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
                                  Schema.Union([
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                    ).annotate({
                                      description:
                                        'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
                                    }),
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) => (input === 'null' ? null : input),
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(Schema.Null),
                                    ),
                                  ]),
                                ),
                              ),
                            ),
                          ),
                        }).annotate({
                          description:
                            'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
                        }),
                      ),
                      advancedSyntax: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
                        }),
                      optionalWords: Schema.Union([
                        Schema.String,
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Null),
                        ),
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
                        )
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                          .annotate({
                            description:
                              'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
                            jsonSchemaExamples: [['blue', 'iphone case']],
                          }),
                      ]).annotate({
                        description:
                          'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
                      }),
                      disableExactOnAttributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
                        .annotate({
                          description:
                            'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
                          jsonSchemaExamples: [['description']],
                        }),
                      exactOnSingleWordQuery: Schema.Literals(['attribute', 'none', 'word'])
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('attribute')))
                        .annotate({
                          description:
                            'Determines how the [Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes) is computed when the search query has only one word.\n\n- `attribute`.\n  The Exact ranking criterion is 1 if the query word and attribute value are the same.\n  For example, a search for "road" will match the value "road", but not "road trip".\n\n- `none`.\n  The Exact ranking criterion is ignored on single-word searches.\n\n- `word`.\n  The Exact ranking criterion is 1 if the query word is found in the attribute value.\n  The query word must have at least 3 characters and must not be a stop word.\n  Only exact matches will be highlighted,\n  partial and prefix matches won\'t.\n',
                        }),
                      alternativesAsExact: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(AlternativesAsExactSchema)),
                      )
                        .pipe(
                          Schema.withDecodingDefaultType(
                            Effect.succeed(['ignorePlurals', 'singleWordSynonym']),
                          ),
                        )
                        .annotate({
                          description:
                            'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
                        }),
                      advancedSyntaxFeatures: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(AdvancedSyntaxFeaturesSchema)),
                      )
                        .pipe(
                          Schema.withDecodingDefaultType(
                            Effect.succeed(['exactPhrase', 'excludeWords']),
                          ),
                        )
                        .annotate({
                          description:
                            'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
                        }),
                      distinct: Schema.Union([
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          )
                          .annotate({
                            description:
                              'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
                          }),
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
                          .check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(4),
                          )
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
                          .annotate({
                            description:
                              "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
                          }),
                      ]).annotate({
                        description:
                          'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
                        jsonSchemaExamples: [1],
                      }),
                      replaceSynonymsInHighlight: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
                        }),
                      minProximity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(7),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
                        .annotate({
                          description:
                            'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
                        }),
                      responseFields: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['*'])))
                        .annotate({
                          description:
                            "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
                        }),
                      maxValuesPerFacet: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
                        .annotate({
                          description: 'Maximum number of facet values to return for each facet.',
                        }),
                      sortFacetValuesBy: Schema.String.pipe(
                        Schema.withDecodingDefaultType(Effect.succeed('count')),
                      ).annotate({
                        description:
                          "Order in which to retrieve facet values.\n- `count`.\n  Facet values are retrieved by decreasing count.\n  The count is the number of matching records containing this facet value.\n- `alpha`.\n  Retrieve facet values alphabetically.\nThis setting doesn't influence how facet values are displayed in your UI (see `renderingContent`).\nFor more information, see [facet value display](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/facet-display/js).\n",
                      }),
                      attributeCriteriaComputedByMinProximity: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
                        }),
                      attributeCriteriaComputedBy: Schema.Literals(['minProximity', 'best', 'sum'])
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed('best')))
                        .annotate({
                          description:
                            "Strategy for computing the Attribute ranking criterion.\nThis mainly affects multi-word queries with matches in more than one attribute.\n\nThe `ranking` setting decides whether `best` takes effect.\nWhen Attribute comes after Proximity, which is the default order, the engine always uses the `minProximity` strategy and ignores `best`.\nTo select `best`, move Attribute before Proximity in `ranking`.\nThe `sum` strategy applies in both orders.\n\n- `minProximity`.\n  Pick the best matching attribute from the attributes that form the best proximity score.\n  On an ordered attribute, the match position breaks ties.\n- `best`.\n  Pick the best matching attribute from all attributes that match any query word.\n  On an ordered attribute, the match position breaks ties.\n- `sum`.\n  Add up a score for every query word instead of picking one attribute.\n  Each word's score comes from the attribute it matched, and from its position in that attribute when the attribute is ordered.\n  A query word that matches nothing adds a large penalty.\n  A record with a lower total ranks higher.\n  A record therefore cannot rank high only because one word of a multi-word query matched a top attribute.\n  Use `sum` with short, relevant attributes, and set long-text attributes to unordered.\n",
                        }),
                      renderingContent: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            facetOrdering: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  facets: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        order: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ).annotate({
                                            description:
                                              'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                                          }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['order'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({ description: 'Order of facet names.' }),
                                  ),
                                  values: Schema.optionalKey(
                                    Schema.Record(
                                      Schema.String,
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          order: Schema.optionalKey(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(Schema.Array(Schema.String)),
                                            ).annotate({
                                              description:
                                                'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                                            }),
                                          ),
                                          sortRemainingBy:
                                            Schema.optionalKey(SortRemainingBySchema),
                                          hide: Schema.optionalKey(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(Schema.Array(Schema.String)),
                                            ).annotate({ description: 'Hide facet values.' }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['order', 'sortRemainingBy', 'hide'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'Order of facet values. One object for each facet.',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['facets', 'values'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description: 'Order of facet names and facet values in your UI.',
                                }),
                            ),
                            redirect: Schema.optionalKey(RedirectURLSchema),
                            widgets: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  banners: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              image: Schema.optionalKey(
                                                Schema.StructWithRest(
                                                  Schema.Struct({
                                                    urls: Schema.optionalKey(
                                                      Schema.Unknown.pipe(
                                                        Schema.decodeTo(
                                                          Schema.Unknown,
                                                          SchemaTransformation.transform<
                                                            unknown,
                                                            unknown
                                                          >({
                                                            decode: (input) =>
                                                              input === undefined ||
                                                              Array.isArray(input)
                                                                ? input
                                                                : [input],
                                                            encode: (output) => output,
                                                          }),
                                                        ),
                                                        Schema.decodeTo(
                                                          Schema.Array(BannerImageUrlSchema),
                                                        ),
                                                      ),
                                                    ),
                                                    title: Schema.optionalKey(Schema.String),
                                                  }),
                                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                                )
                                                  .check(
                                                    Schema.makeFilter((input) =>
                                                      Object.keys(input).every((key) =>
                                                        ['urls', 'title'].includes(key),
                                                      ),
                                                    ),
                                                  )
                                                  .annotate({
                                                    description: 'Image to show inside a banner.',
                                                  }),
                                              ),
                                              link: Schema.optionalKey(BannerLinkSchema),
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          )
                                            .check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['image', 'link'].includes(key),
                                                ),
                                              ),
                                            )
                                            .annotate({
                                              description:
                                                'Banner with image and link to redirect users.',
                                            }),
                                        ),
                                      ),
                                    ).annotate({
                                      description:
                                        'Banners defined in the Merchandising Studio for a given search.',
                                    }),
                                  ),
                                  resultCard: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        enabled: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          )
                                            .pipe(
                                              Schema.decodeTo(
                                                Schema.Boolean,
                                                SchemaTransformation.transform({
                                                  decode: (input) =>
                                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                  encode: (output) => (output ? 'true' : 'false'),
                                                }),
                                              ),
                                            )
                                            .annotate({
                                              description:
                                                'Whether to show the Result Card for the current search.',
                                            }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['enabled'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({
                                        description:
                                          'Agent Studio Result Card to display for a given search.',
                                      }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['banners', 'resultCard'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Widgets returned from any rules that are applied to the current search.',
                                }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        )
                          .check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['facetOrdering', 'redirect', 'widgets'].includes(key),
                              ),
                            ),
                          )
                          .annotate({
                            description:
                              'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
                          }),
                      ),
                      enableReRanking: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                        .annotate({
                          description:
                            'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
                        }),
                      reRankingApplyFilter: Schema.optionalKey(
                        Schema.Union([
                          Schema.Union([
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ReRankingApplyFilterSchema)),
                            ),
                            Schema.String,
                          ]).annotate({
                            description:
                              'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
                          }),
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(Schema.Null),
                          ),
                        ]),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'attributesToRetrieve',
                          'ranking',
                          'relevancyStrictness',
                          'attributesToHighlight',
                          'attributesToSnippet',
                          'highlightPreTag',
                          'highlightPostTag',
                          'snippetEllipsisText',
                          'restrictHighlightAndSnippetArrays',
                          'hitsPerPage',
                          'minWordSizefor1Typo',
                          'minWordSizefor2Typos',
                          'typoTolerance',
                          'allowTyposOnNumericTokens',
                          'disableTypoToleranceOnAttributes',
                          'ignorePlurals',
                          'removeStopWords',
                          'queryLanguages',
                          'decompoundQuery',
                          'enableRules',
                          'enablePersonalization',
                          'queryType',
                          'removeWordsIfNoResults',
                          'mode',
                          'semanticSearch',
                          'advancedSyntax',
                          'optionalWords',
                          'disableExactOnAttributes',
                          'exactOnSingleWordQuery',
                          'alternativesAsExact',
                          'advancedSyntaxFeatures',
                          'distinct',
                          'replaceSynonymsInHighlight',
                          'minProximity',
                          'responseFields',
                          'maxValuesPerFacet',
                          'sortFacetValuesBy',
                          'attributeCriteriaComputedByMinProximity',
                          'attributeCriteriaComputedBy',
                          'renderingContent',
                          'enableReRanking',
                          'reRankingApplyFilter',
                        ].includes(key),
                      ),
                    ),
                  ),
                )(input),
              ),
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({
                      allowReRankingOnPersonalization: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                        .annotate({
                          description:
                            "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
                        }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['allowReRankingOnPersonalization'].includes(key),
                      ),
                    ),
                  ),
                )(input),
              ),
            )
            .annotate({
              description:
                'Each parameter value, including the `query` must not be larger than 512 bytes.',
            }),
          filters: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
            }),
          ),
          validUntil: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
            }),
          ),
          restrictIndices: Schema.optionalKey(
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
            ).annotate({
              description:
                'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
            }),
          ),
          restrictSources: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
              jsonSchemaExamples: ['192.168.1.0/24'],
            }),
          ),
          userToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'searchParams',
              'filters',
              'validUntil',
              'restrictIndices',
              'restrictSources',
              'userToken',
            ].includes(key),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getAccountCopyIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceIndexName: Schema.String,
      destinationAppID: Schema.String,
      destinationApiKey: Schema.String,
      destinationIndexName: Schema.String,
      batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
})

export const getReplaceAllObjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      objects: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
      ),
      batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      scopes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ScopeTypeSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReplaceAllObjectsResponseSchema),
})

export const getReplaceAllObjectsWithTransformationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      objects: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
      ),
      batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      scopes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ScopeTypeSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReplaceAllObjectsWithTransformationResponseSchema),
})

export const getChunkedBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      objects: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
      ),
      action: Schema.optionalKey(ActionSchema),
      waitForTasks: Schema.optionalKey(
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
      batchSize: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(BatchResponseSchema)),
})

export const getSaveObjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      objects: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
      ),
      waitForTasks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      requestOptions: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BatchResponseSchema)),
})

export const getSaveObjectsWithTransformationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      objects: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
      ),
      waitForTasks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      requestOptions: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WatchResponseSchema)),
})

export const postDeleteObjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      objectIDs: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      waitForTasks: Schema.optionalKey(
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
      batchSize: Schema.optionalKey(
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
      requestOptions: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BatchResponseSchema)),
})

export const postPartialUpdateObjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      objects: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
      ),
      createIfNotExists: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      waitForTasks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      requestOptions: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BatchResponseSchema)),
})

export const postPartialUpdateObjectsWithTransformationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexName: Schema.String,
      objects: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
      ),
      createIfNotExists: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      waitForTasks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      requestOptions: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WatchResponseSchema)),
})

export const getIndexExistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ indexName: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getSetClientApiKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})
