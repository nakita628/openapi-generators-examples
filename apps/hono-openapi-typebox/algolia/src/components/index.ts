import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const BuiltInOperationTypeSchema = Type.Union(
  [
    Type.Literal('Increment'),
    Type.Literal('Decrement'),
    Type.Literal('Add'),
    Type.Literal('Remove'),
    Type.Literal('AddUnique'),
    Type.Literal('IncrementFrom'),
    Type.Literal('IncrementSet'),
  ],
  { ref: 'builtInOperationType', description: 'How to change the attribute.' },
)

export type BuiltInOperationType = Static<typeof BuiltInOperationTypeSchema>

export const BuiltInOperationValueSchema = Type.Union(
  [
    Type.String({
      description:
        'A string to append or remove for the `Add`, `Remove`, and `AddUnique` operations.',
    }),
    Type.Integer({
      description: 'A number to add, remove, or append, depending on the operation.',
    }),
  ],
  { ref: 'builtInOperationValue' },
)

export type BuiltInOperationValue = Static<typeof BuiltInOperationValueSchema>

export const BuiltInOperationSchema = Type.Object(
  { _operation: BuiltInOperationTypeSchema, value: BuiltInOperationValueSchema },
  {
    ref: 'builtInOperation',
    additionalProperties: false,
    description: 'Update to perform on the attribute.',
  },
)

export type BuiltInOperation = Static<typeof BuiltInOperationSchema>

export const AttributeToUpdateSchema = Type.Union([Type.String(), BuiltInOperationSchema], {
  ref: 'attributeToUpdate',
  deprecated: true,
})

export type AttributeToUpdate = Static<typeof AttributeToUpdateSchema>

export const ErrorBaseSchema = Type.Object(
  { message: Type.Optional(Type.String({ examples: ['Invalid Application-Id or API-Key'] })) },
  { ref: 'ErrorBase', description: 'Error.' },
)

export type ErrorBase = Static<typeof ErrorBaseSchema>

export const ParamsAsStringSchema = Type.Optional(
  Type.String({
    ref: 'paramsAsString',
    description: 'Search parameters as a URL-encoded query string.',
    examples: ['hitsPerPage=2&getRankingInfo=1'],
    default: '',
  }),
)

export type ParamsAsString = Static<typeof ParamsAsStringSchema>

export const SearchParamsStringSchema = Type.Object(
  { params: Type.Optional(ParamsAsStringSchema) },
  {
    ref: 'searchParamsString',
    additionalProperties: false,
    description: 'Search parameters as query string.',
  },
)

export type SearchParamsString = Static<typeof SearchParamsStringSchema>

export const QuerySchema = Type.Optional(
  Type.String({ ref: 'query', description: 'Search query.', default: '' }),
)

export type Query = Static<typeof QuerySchema>

export const SearchParamsQuerySchema = Type.Object(
  { query: Type.Optional(QuerySchema) },
  { ref: 'searchParamsQuery', additionalProperties: false },
)

export type SearchParamsQuery = Static<typeof SearchParamsQuerySchema>

export const SimilarQuerySchema = Type.Optional(
  Type.String({
    ref: 'similarQuery',
    description:
      'Keywords to be used instead of the search query to conduct a more broader search.\nUsing the `similarQuery` parameter changes other settings\n- `queryType` is set to `prefixNone`.\n- `removeStopWords` is set to true.\n- `words` is set as the first ranking criterion.\n- All remaining words are treated as `optionalWords`.\nSince the `similarQuery` is supposed to do a broad search, they usually return many results.\nCombine it with `filters` to narrow down the list of results.\n',
    examples: ['comedy drama crime Macy Buscemi'],
    default: '',
  }),
)

export type SimilarQuery = Static<typeof SimilarQuerySchema>

export const FiltersSchema = Type.String({
  ref: 'filters',
  description:
    "Filter expression to only include items that match the filter criteria in the response.\n\nYou can use these filter expressions:\n\n- **Numeric filters.** `<facet> <op> <number>`, where `<op>` is one of `<`, `<=`, `=`, `!=`, `>`, `>=`.\n- **Ranges.** `<facet>:<lower> TO <upper>`, where `<lower>` and `<upper>` are the lower and upper limits of the range (inclusive).\n- **Facet filters.** `<facet>:<value>`, where `<facet>` is a facet attribute (case-sensitive) and `<value>` a facet value.\n- **Tag filters.** `_tags:<value>` or just `<value>` (case-sensitive).\n- **Boolean filters.** `<facet>: true | false`.\n\nYou can combine filters with `AND`, `OR`, and `NOT` operators with the following restrictions:\n\n- You can only combine filters of the same type with `OR`.\n  **Not supported:** `facet:value OR num > 3`.\n- You can't use `NOT` with combinations of filters.\n  **Not supported:** `NOT(facet:value OR facet:value)`\n- You can't combine conjunctions (`AND`) with `OR`.\n  **Not supported:** `facet:value OR (facet:value AND facet:value)`\n\nUse quotes if the facet attribute name or facet value contains spaces, keywords (`OR`, `AND`, `NOT`), or quotes.\nIf a facet attribute is an array, the filter matches if it matches at least one element of the array.\n\nFor more information, see [Filters](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering).\n",
  examples: ['(category:Book OR category:Ebook) AND _tags:published'],
})

export type Filters = Static<typeof FiltersSchema>

export const FacetFiltersSchema = Type.Cyclic(
  {
    FacetFiltersSchema: Type.Union([Type.Array(Type.Ref('FacetFiltersSchema')), Type.String()], {
      description:
        "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
      examples: [[['category:Book', 'category:-Movie'], 'author:John Doe']],
    }),
  },
  'FacetFiltersSchema',
  { ref: 'facetFilters' },
)

export type FacetFilters = Static<typeof FacetFiltersSchema>

export const OptionalFiltersSchema = Type.Cyclic(
  {
    OptionalFiltersSchema: Type.Union(
      [Type.Array(Type.Ref('OptionalFiltersSchema')), Type.String()],
      {
        description:
          "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
        examples: [['category:Book', 'author:John Doe']],
      },
    ),
  },
  'OptionalFiltersSchema',
  { ref: 'optionalFilters' },
)

export type OptionalFilters = Static<typeof OptionalFiltersSchema>

export const NumericFiltersSchema = Type.Cyclic(
  {
    NumericFiltersSchema: Type.Union(
      [Type.Array(Type.Ref('NumericFiltersSchema')), Type.String()],
      {
        description:
          'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
        examples: [[['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000']],
      },
    ),
  },
  'NumericFiltersSchema',
  { ref: 'numericFilters' },
)

export type NumericFilters = Static<typeof NumericFiltersSchema>

export const TagFiltersSchema = Type.Cyclic(
  {
    TagFiltersSchema: Type.Union([Type.Array(Type.Ref('TagFiltersSchema')), Type.String()], {
      description:
        "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
      examples: [[['Book', 'Movie'], 'SciFi']],
    }),
  },
  'TagFiltersSchema',
  { ref: 'tagFilters' },
)

export type TagFilters = Static<typeof TagFiltersSchema>

export const SumOrFiltersScoresSchema = Type.Optional(
  Type.Boolean({
    ref: 'sumOrFiltersScores',
    description:
      'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
    default: false,
  }),
)

export type SumOrFiltersScores = Static<typeof SumOrFiltersScoresSchema>

export const RestrictSearchableAttributesSchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'restrictSearchableAttributes',
    description:
      'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
    examples: [['title', 'author']],
    default: [],
  }),
)

export type RestrictSearchableAttributes = Static<typeof RestrictSearchableAttributesSchema>

export const FacetingAfterDistinctSchema = Type.Optional(
  Type.Boolean({
    ref: 'facetingAfterDistinct',
    description:
      "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
    default: false,
  }),
)

export type FacetingAfterDistinct = Static<typeof FacetingAfterDistinctSchema>

export const PageSchema = Type.Optional(
  Type.Integer({
    ref: 'page',
    minimum: 0,
    description: 'Page of search results to retrieve.',
    default: 0,
  }),
)

export type Page = Static<typeof PageSchema>

export const LengthSchema = Type.Integer({
  ref: 'length',
  minimum: 0,
  maximum: 1000,
  description: 'Number of hits to retrieve (used in combination with `offset`).',
})

export type Length = Static<typeof LengthSchema>

export const AroundLatLngSchema = Type.Optional(
  Type.String({
    ref: 'aroundLatLng',
    description:
      'Coordinates for the center of a circle, expressed as a comma-separated string of latitude and longitude.\n\nOnly records included within a circle around this central location are included in the results.\nThe radius of the circle is determined by the `aroundRadius` and `minimumAroundRadius` settings.\nThis parameter is ignored if you also specify `insidePolygon` or `insideBoundingBox`.\n',
    examples: ['40.71,-74.01'],
    default: '',
  }),
)

export type AroundLatLng = Static<typeof AroundLatLngSchema>

export const AroundLatLngViaIPSchema = Type.Optional(
  Type.Boolean({
    ref: 'aroundLatLngViaIP',
    description: "Whether to obtain the coordinates from the request's IP address.",
    default: false,
  }),
)

export type AroundLatLngViaIP = Static<typeof AroundLatLngViaIPSchema>

export const AroundRadiusAllSchema = Type.Literal('all', {
  ref: 'aroundRadiusAll',
  description: "Return all records with a valid `_geoloc` attribute. Don't filter by distance.",
})

export type AroundRadiusAll = Static<typeof AroundRadiusAllSchema>

export const AroundRadiusSchema = Type.Union(
  [
    Type.Integer({
      minimum: 1,
      description: 'Maximum search radius around a central location in meters.',
    }),
    AroundRadiusAllSchema,
  ],
  {
    ref: 'aroundRadius',
    description:
      'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
  },
)

export type AroundRadius = Static<typeof AroundRadiusSchema>

export const AroundPrecisionFromValueSchema = Type.Array(
  Type.Object(
    {
      from: Type.Optional(
        Type.Integer({
          description:
            'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
          examples: [20],
        }),
      ),
      value: Type.Optional(
        Type.Integer({
          description:
            'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
        }),
      ),
    },
    { description: 'Range object with lower and upper values in meters to define custom ranges.' },
  ),
  { ref: 'aroundPrecisionFromValue' },
)

export type AroundPrecisionFromValue = Static<typeof AroundPrecisionFromValueSchema>

export const AroundPrecisionSchema = Type.Union(
  [
    Type.Optional(
      Type.Integer({
        description:
          'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
        default: 10,
      }),
    ),
    AroundPrecisionFromValueSchema,
  ],
  {
    ref: 'aroundPrecision',
    description:
      'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
  },
)

export type AroundPrecision = Static<typeof AroundPrecisionSchema>

export const MinimumAroundRadiusSchema = Type.Integer({
  ref: 'minimumAroundRadius',
  minimum: 1,
  description:
    "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
})

export type MinimumAroundRadius = Static<typeof MinimumAroundRadiusSchema>

export const InsideBoundingBoxArraySchema = Type.Array(
  Type.Array(Type.Number(), { minItems: 4, maxItems: 4 }),
  {
    ref: 'insideBoundingBoxArray',
    description:
      'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
    examples: [
      [
        [47.3165, 4.9665, 47.3424, 5.0201],
        [40.9234, 2.1185, 38.643, 1.9916],
      ],
    ],
  },
)

export type InsideBoundingBoxArray = Static<typeof InsideBoundingBoxArraySchema>

export const InsideBoundingBoxSchema = Type.Union(
  [Type.String(), Type.Null(), InsideBoundingBoxArraySchema],
  { ref: 'insideBoundingBox' },
)

export type InsideBoundingBox = Static<typeof InsideBoundingBoxSchema>

export const InsidePolygonSchema = Type.Array(
  Type.Array(Type.Number(), { minItems: 6, maxItems: 20000 }),
  {
    ref: 'insidePolygon',
    description:
      'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
    examples: [
      [
        [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
        [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
      ],
    ],
  },
)

export type InsidePolygon = Static<typeof InsidePolygonSchema>

export const SupportedLanguageSchema = Type.Union(
  [
    Type.Literal('af'),
    Type.Literal('ar'),
    Type.Literal('az'),
    Type.Literal('bg'),
    Type.Literal('bn'),
    Type.Literal('ca'),
    Type.Literal('cs'),
    Type.Literal('cy'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('eo'),
    Type.Literal('es'),
    Type.Literal('et'),
    Type.Literal('eu'),
    Type.Literal('fa'),
    Type.Literal('fi'),
    Type.Literal('fo'),
    Type.Literal('fr'),
    Type.Literal('ga'),
    Type.Literal('gl'),
    Type.Literal('he'),
    Type.Literal('hi'),
    Type.Literal('hu'),
    Type.Literal('hy'),
    Type.Literal('id'),
    Type.Literal('is'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ka'),
    Type.Literal('kk'),
    Type.Literal('ko'),
    Type.Literal('ku'),
    Type.Literal('ky'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('mi'),
    Type.Literal('mn'),
    Type.Literal('mr'),
    Type.Literal('ms'),
    Type.Literal('mt'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('no'),
    Type.Literal('ns'),
    Type.Literal('pl'),
    Type.Literal('ps'),
    Type.Literal('pt'),
    Type.Literal('pt-br'),
    Type.Literal('qu'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sq'),
    Type.Literal('sv'),
    Type.Literal('sw'),
    Type.Literal('ta'),
    Type.Literal('te'),
    Type.Literal('th'),
    Type.Literal('tl'),
    Type.Literal('tn'),
    Type.Literal('tr'),
    Type.Literal('tt'),
    Type.Literal('uk'),
    Type.Literal('ur'),
    Type.Literal('uz'),
    Type.Literal('zh'),
  ],
  { ref: 'supportedLanguage', description: 'ISO code for a supported language.' },
)

export type SupportedLanguage = Static<typeof SupportedLanguageSchema>

export const NaturalLanguagesSchema = Type.Optional(
  Type.Array(SupportedLanguageSchema, {
    ref: 'naturalLanguages',
    description:
      'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
    default: [],
  }),
)

export type NaturalLanguages = Static<typeof NaturalLanguagesSchema>

export const RuleContextsSchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'ruleContexts',
    description:
      'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
    examples: [['mobile']],
    default: [],
  }),
)

export type RuleContexts = Static<typeof RuleContextsSchema>

export const PersonalizationImpactSchema = Type.Optional(
  Type.Integer({
    ref: 'personalizationImpact',
    minimum: 0,
    maximum: 100,
    description:
      'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
    default: 100,
  }),
)

export type PersonalizationImpact = Static<typeof PersonalizationImpactSchema>

export const UserTokenSchema = Type.String({
  ref: 'userToken',
  description:
    'Unique pseudonymous or anonymous user identifier.\n\nThis helps with analytics and click and conversion events.\nFor more information, see [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken).\n',
  examples: ['test-user-123'],
})

export type UserToken = Static<typeof UserTokenSchema>

export const GetRankingInfoSchema = Type.Optional(
  Type.Boolean({
    ref: 'getRankingInfo',
    description: 'Whether the search response should include detailed ranking information.',
    default: false,
  }),
)

export type GetRankingInfo = Static<typeof GetRankingInfoSchema>

export const SynonymsSchema = Type.Optional(
  Type.Boolean({
    ref: 'synonyms',
    description: "Whether to take into account an index's synonyms for this search.",
    default: true,
  }),
)

export type Synonyms = Static<typeof SynonymsSchema>

export const ClickAnalyticsSchema = Type.Optional(
  Type.Boolean({
    ref: 'clickAnalytics',
    description:
      'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
    default: false,
  }),
)

export type ClickAnalytics = Static<typeof ClickAnalyticsSchema>

export const AnalyticsSchema = Type.Optional(
  Type.Boolean({
    ref: 'analytics',
    description: 'Whether this search will be included in Analytics.',
    default: true,
  }),
)

export type Analytics = Static<typeof AnalyticsSchema>

export const AnalyticsTagsSchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'analyticsTags',
    description:
      'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
    default: [],
  }),
)

export type AnalyticsTags = Static<typeof AnalyticsTagsSchema>

export const PercentileComputationSchema = Type.Optional(
  Type.Boolean({
    ref: 'percentileComputation',
    description: 'Whether to include this search when calculating processing-time percentiles.',
    default: true,
  }),
)

export type PercentileComputation = Static<typeof PercentileComputationSchema>

export const EnableABTestSchema = Type.Optional(
  Type.Boolean({
    ref: 'enableABTest',
    description: 'Whether to enable A/B testing for this search.',
    default: true,
  }),
)

export type EnableABTest = Static<typeof EnableABTestSchema>

export const BaseSearchParamsWithoutQuerySchema = Type.Object(
  {
    similarQuery: Type.Optional(SimilarQuerySchema),
    filters: Type.Optional(FiltersSchema),
    facetFilters: Type.Optional(FacetFiltersSchema),
    optionalFilters: Type.Optional(OptionalFiltersSchema),
    numericFilters: Type.Optional(NumericFiltersSchema),
    tagFilters: Type.Optional(TagFiltersSchema),
    sumOrFiltersScores: Type.Optional(SumOrFiltersScoresSchema),
    restrictSearchableAttributes: Type.Optional(RestrictSearchableAttributesSchema),
    facets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
        examples: [['*']],
        default: [],
      }),
    ),
    facetingAfterDistinct: Type.Optional(FacetingAfterDistinctSchema),
    page: Type.Optional(PageSchema),
    offset: Type.Optional(Type.Integer({ description: 'Position of the first hit to retrieve.' })),
    length: Type.Optional(LengthSchema),
    aroundLatLng: Type.Optional(AroundLatLngSchema),
    aroundLatLngViaIP: Type.Optional(AroundLatLngViaIPSchema),
    aroundRadius: Type.Optional(AroundRadiusSchema),
    aroundPrecision: Type.Optional(AroundPrecisionSchema),
    minimumAroundRadius: Type.Optional(MinimumAroundRadiusSchema),
    insideBoundingBox: Type.Optional(InsideBoundingBoxSchema),
    insidePolygon: Type.Optional(InsidePolygonSchema),
    naturalLanguages: Type.Optional(NaturalLanguagesSchema),
    ruleContexts: Type.Optional(RuleContextsSchema),
    personalizationImpact: Type.Optional(PersonalizationImpactSchema),
    userToken: Type.Optional(UserTokenSchema),
    getRankingInfo: Type.Optional(GetRankingInfoSchema),
    synonyms: Type.Optional(SynonymsSchema),
    clickAnalytics: Type.Optional(ClickAnalyticsSchema),
    analytics: Type.Optional(AnalyticsSchema),
    analyticsTags: Type.Optional(AnalyticsTagsSchema),
    percentileComputation: Type.Optional(PercentileComputationSchema),
    enableABTest: Type.Optional(EnableABTestSchema),
  },
  { ref: 'baseSearchParamsWithoutQuery', additionalProperties: false },
)

export type BaseSearchParamsWithoutQuery = Static<typeof BaseSearchParamsWithoutQuerySchema>

export const BaseSearchParamsSchema = Type.Intersect(
  [SearchParamsQuerySchema, BaseSearchParamsWithoutQuerySchema],
  { ref: 'baseSearchParams' },
)

export type BaseSearchParams = Static<typeof BaseSearchParamsSchema>

export const AttributesToRetrieveSchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'attributesToRetrieve',
    description:
      'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
    examples: [['author', 'title', 'content']],
    default: ['*'],
  }),
)

export type AttributesToRetrieve = Static<typeof AttributesToRetrieveSchema>

export const RelevancyStrictnessSchema = Type.Optional(
  Type.Integer({
    ref: 'relevancyStrictness',
    description:
      "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
    examples: [90],
    default: 100,
  }),
)

export type RelevancyStrictness = Static<typeof RelevancyStrictnessSchema>

export const AttributesToHighlightSchema = Type.Array(Type.String(), {
  ref: 'attributesToHighlight',
  description:
    'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
  examples: [['author', 'title', 'conten', 'content']],
})

export type AttributesToHighlight = Static<typeof AttributesToHighlightSchema>

export const AttributesToSnippetSchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'attributesToSnippet',
    description:
      'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
    examples: [['content:80', 'description']],
    default: [],
  }),
)

export type AttributesToSnippet = Static<typeof AttributesToSnippetSchema>

export const HighlightPreTagSchema = Type.Optional(
  Type.String({
    ref: 'highlightPreTag',
    description:
      'HTML tag to insert before the highlighted parts in all highlighted results and snippets.',
    default: '<em>',
  }),
)

export type HighlightPreTag = Static<typeof HighlightPreTagSchema>

export const HighlightPostTagSchema = Type.Optional(
  Type.String({
    ref: 'highlightPostTag',
    description:
      'HTML tag to insert after the highlighted parts in all highlighted results and snippets.',
    default: '</em>',
  }),
)

export type HighlightPostTag = Static<typeof HighlightPostTagSchema>

export const SnippetEllipsisTextSchema = Type.Optional(
  Type.String({
    ref: 'snippetEllipsisText',
    description: 'String used as an ellipsis indicator when a snippet is truncated.',
    default: '…',
  }),
)

export type SnippetEllipsisText = Static<typeof SnippetEllipsisTextSchema>

export const RestrictHighlightAndSnippetArraysSchema = Type.Optional(
  Type.Boolean({
    ref: 'restrictHighlightAndSnippetArrays',
    description:
      'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
    default: false,
  }),
)

export type RestrictHighlightAndSnippetArrays = Static<
  typeof RestrictHighlightAndSnippetArraysSchema
>

export const HitsPerPageSchema = Type.Optional(
  Type.Integer({
    ref: 'hitsPerPage',
    minimum: 1,
    maximum: 1000,
    description: 'Number of hits per page.',
    default: 20,
  }),
)

export type HitsPerPage = Static<typeof HitsPerPageSchema>

export const MinWordSizefor1TypoSchema = Type.Optional(
  Type.Integer({
    ref: 'minWordSizefor1Typo',
    description:
      'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
    default: 4,
  }),
)

export type MinWordSizefor1Typo = Static<typeof MinWordSizefor1TypoSchema>

export const MinWordSizefor2TyposSchema = Type.Optional(
  Type.Integer({
    ref: 'minWordSizefor2Typos',
    description:
      'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
    default: 8,
  }),
)

export type MinWordSizefor2Typos = Static<typeof MinWordSizefor2TyposSchema>

export const TypoToleranceEnumSchema = Type.Union(
  [Type.Literal('min'), Type.Literal('strict'), Type.Literal('true'), Type.Literal('false')],
  {
    ref: 'typoToleranceEnum',
    description:
      '- `min`. Return matches with the lowest number of typos.\n  For example, if you have matches without typos, only include those.\n  But if there are no matches without typos (with 1 typo), include matches with 1 typo (2 typos).\n- `strict`. Return matches with the two lowest numbers of typos.\n  With `strict`, the Typo ranking criterion is applied first in the `ranking` setting.\n',
  },
)

export type TypoToleranceEnum = Static<typeof TypoToleranceEnumSchema>

export const TypoToleranceSchema = Type.Union(
  [
    Type.Optional(
      Type.Boolean({
        description:
          'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
        default: true,
      }),
    ),
    TypoToleranceEnumSchema,
  ],
  {
    ref: 'typoTolerance',
    description:
      'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
  },
)

export type TypoTolerance = Static<typeof TypoToleranceSchema>

export const AllowTyposOnNumericTokensSchema = Type.Optional(
  Type.Boolean({
    ref: 'allowTyposOnNumericTokens',
    description:
      'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
    default: true,
  }),
)

export type AllowTyposOnNumericTokens = Static<typeof AllowTyposOnNumericTokensSchema>

export const DisableTypoToleranceOnAttributesSchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'disableTypoToleranceOnAttributes',
    description:
      'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
    examples: [['sku']],
    default: [],
  }),
)

export type DisableTypoToleranceOnAttributes = Static<typeof DisableTypoToleranceOnAttributesSchema>

export const BooleanStringSchema = Type.Union([Type.Literal('true'), Type.Literal('false')], {
  ref: 'booleanString',
})

export type BooleanString = Static<typeof BooleanStringSchema>

export const IgnorePluralsSchema = Type.Union(
  [
    Type.Array(SupportedLanguageSchema, {
      description:
        'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
    }),
    BooleanStringSchema,
    Type.Optional(
      Type.Boolean({
        description:
          "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
        default: false,
      }),
    ),
  ],
  {
    ref: 'ignorePlurals',
    description:
      'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
    examples: [['ca', 'es']],
  },
)

export type IgnorePlurals = Static<typeof IgnorePluralsSchema>

export const RemoveStopWordsSchema = Type.Union(
  [
    Type.Array(SupportedLanguageSchema, {
      description:
        'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
    }),
    Type.Optional(
      Type.Boolean({
        description:
          'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
        default: false,
      }),
    ),
  ],
  {
    ref: 'removeStopWords',
    description:
      'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
    examples: [['ca', 'es']],
  },
)

export type RemoveStopWords = Static<typeof RemoveStopWordsSchema>

export const QueryLanguagesSchema = Type.Optional(
  Type.Array(SupportedLanguageSchema, {
    ref: 'queryLanguages',
    description:
      "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
    examples: [['es']],
    default: [],
  }),
)

export type QueryLanguages = Static<typeof QueryLanguagesSchema>

export const DecompoundQuerySchema = Type.Optional(
  Type.Boolean({
    ref: 'decompoundQuery',
    description:
      "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
    default: true,
  }),
)

export type DecompoundQuery = Static<typeof DecompoundQuerySchema>

export const EnableRulesSchema = Type.Optional(
  Type.Boolean({ ref: 'enableRules', description: 'Whether to enable rules.', default: true }),
)

export type EnableRules = Static<typeof EnableRulesSchema>

export const EnablePersonalizationSchema = Type.Optional(
  Type.Boolean({
    ref: 'enablePersonalization',
    description: 'Whether to enable Personalization.',
    default: false,
  }),
)

export type EnablePersonalization = Static<typeof EnablePersonalizationSchema>

export const QueryTypeSchema = Type.Optional(
  Type.Union([Type.Literal('prefixLast'), Type.Literal('prefixAll'), Type.Literal('prefixNone')], {
    ref: 'queryType',
    description:
      'Determines if and how query words are interpreted as prefixes.\n\nBy default, only the last query word is treated as a prefix (`prefixLast`).\nTo turn off prefix search, use `prefixNone`.\nAvoid `prefixAll`, which treats all query words as prefixes.\nThis might lead to counterintuitive results and makes your search slower.\n\nFor more information, see [Prefix searching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/prefix-searching).\n',
    default: 'prefixLast',
  }),
)

export type QueryType = Static<typeof QueryTypeSchema>

export const RemoveWordsIfNoResultsSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('none'),
      Type.Literal('lastWords'),
      Type.Literal('firstWords'),
      Type.Literal('allOptional'),
    ],
    {
      ref: 'removeWordsIfNoResults',
      description:
        "Strategy for removing words from the query when it doesn't return any results.\nThis helps to avoid returning empty search results.\n\n- `none`.\n  No words are removed when a query doesn't return results.\n\n- `lastWords`.\n  Treat the last (then second to last, then third to last) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `firstWords`.\n  Treat the first (then second, then third) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `allOptional`.\n  Treat all words as optional.\n\nFor more information, see [Remove words to improve results](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/in-depth/why-use-remove-words-if-no-results).\n",
      examples: ['firstWords'],
      default: 'none',
    },
  ),
)

export type RemoveWordsIfNoResults = Static<typeof RemoveWordsIfNoResultsSchema>

export const ModeSchema = Type.Optional(
  Type.Union([Type.Literal('neuralSearch'), Type.Literal('keywordSearch')], {
    ref: 'mode',
    description:
      'Search mode the index will use to query for results.\n\nThis setting only applies to indices, for which Algolia enabled NeuralSearch for you.\n',
    default: 'keywordSearch',
  }),
)

export type Mode = Static<typeof ModeSchema>

export const SemanticSearchSchema = Type.Object(
  {
    eventSources: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'semanticSearch',
    description:
      'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
  },
)

export type SemanticSearch = Static<typeof SemanticSearchSchema>

export const AdvancedSyntaxSchema = Type.Optional(
  Type.Boolean({
    ref: 'advancedSyntax',
    description:
      'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
    default: false,
  }),
)

export type AdvancedSyntax = Static<typeof AdvancedSyntaxSchema>

export const OptionalWordsArraySchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'optionalWordsArray',
    description:
      'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
    examples: [['blue', 'iphone case']],
    default: [],
  }),
)

export type OptionalWordsArray = Static<typeof OptionalWordsArraySchema>

export const OptionalWordsSchema = Type.Union(
  [Type.String(), Type.Null(), OptionalWordsArraySchema],
  {
    ref: 'optionalWords',
    description:
      'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
  },
)

export type OptionalWords = Static<typeof OptionalWordsSchema>

export const DisableExactOnAttributesSchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'disableExactOnAttributes',
    description:
      'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
    examples: [['description']],
    default: [],
  }),
)

export type DisableExactOnAttributes = Static<typeof DisableExactOnAttributesSchema>

export const ExactOnSingleWordQuerySchema = Type.Optional(
  Type.Union([Type.Literal('attribute'), Type.Literal('none'), Type.Literal('word')], {
    ref: 'exactOnSingleWordQuery',
    description:
      'Determines how the [Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes) is computed when the search query has only one word.\n\n- `attribute`.\n  The Exact ranking criterion is 1 if the query word and attribute value are the same.\n  For example, a search for "road" will match the value "road", but not "road trip".\n\n- `none`.\n  The Exact ranking criterion is ignored on single-word searches.\n\n- `word`.\n  The Exact ranking criterion is 1 if the query word is found in the attribute value.\n  The query word must have at least 3 characters and must not be a stop word.\n  Only exact matches will be highlighted,\n  partial and prefix matches won\'t.\n',
    default: 'attribute',
  }),
)

export type ExactOnSingleWordQuery = Static<typeof ExactOnSingleWordQuerySchema>

export const AlternativesAsExactSchema = Type.Union(
  [
    Type.Literal('ignorePlurals'),
    Type.Literal('singleWordSynonym'),
    Type.Literal('multiWordsSynonym'),
    Type.Literal('ignoreConjugations'),
  ],
  { ref: 'alternativesAsExact' },
)

export type AlternativesAsExact = Static<typeof AlternativesAsExactSchema>

export const IndexSettingsAlternativesAsExactSchema = Type.Optional(
  Type.Array(AlternativesAsExactSchema, {
    ref: 'IndexSettings_alternativesAsExact',
    description:
      'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
    default: ['ignorePlurals', 'singleWordSynonym'],
  }),
)

export type IndexSettingsAlternativesAsExact = Static<typeof IndexSettingsAlternativesAsExactSchema>

export const AdvancedSyntaxFeaturesSchema = Type.Union(
  [Type.Literal('exactPhrase'), Type.Literal('excludeWords')],
  { ref: 'advancedSyntaxFeatures' },
)

export type AdvancedSyntaxFeatures = Static<typeof AdvancedSyntaxFeaturesSchema>

export const IndexSettingsAdvancedSyntaxFeaturesSchema = Type.Optional(
  Type.Array(AdvancedSyntaxFeaturesSchema, {
    ref: 'IndexSettings_advancedSyntaxFeatures',
    description:
      'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
    default: ['exactPhrase', 'excludeWords'],
  }),
)

export type IndexSettingsAdvancedSyntaxFeatures = Static<
  typeof IndexSettingsAdvancedSyntaxFeaturesSchema
>

export const DistinctSchema = Type.Union(
  [
    Type.Boolean({
      description:
        'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
    }),
    Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 4,
        description:
          "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
        default: 0,
      }),
    ),
  ],
  {
    ref: 'distinct',
    description:
      'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
    examples: [1],
  },
)

export type Distinct = Static<typeof DistinctSchema>

export const ReplaceSynonymsInHighlightSchema = Type.Optional(
  Type.Boolean({
    ref: 'replaceSynonymsInHighlight',
    description:
      'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
    default: false,
  }),
)

export type ReplaceSynonymsInHighlight = Static<typeof ReplaceSynonymsInHighlightSchema>

export const MinProximitySchema = Type.Optional(
  Type.Integer({
    ref: 'minProximity',
    minimum: 1,
    maximum: 7,
    description:
      'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
    default: 1,
  }),
)

export type MinProximity = Static<typeof MinProximitySchema>

export const ResponseFieldsSchema = Type.Optional(
  Type.Array(Type.String(), {
    ref: 'responseFields',
    description:
      "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
    default: ['*'],
  }),
)

export type ResponseFields = Static<typeof ResponseFieldsSchema>

export const MaxValuesPerFacetSchema = Type.Optional(
  Type.Integer({
    ref: 'maxValuesPerFacet',
    maximum: 1000,
    description: 'Maximum number of facet values to return for each facet.',
    default: 100,
  }),
)

export type MaxValuesPerFacet = Static<typeof MaxValuesPerFacetSchema>

export const SortFacetValuesBySchema = Type.Optional(
  Type.String({
    ref: 'sortFacetValuesBy',
    description:
      "Order in which to retrieve facet values.\n- `count`.\n  Facet values are retrieved by decreasing count.\n  The count is the number of matching records containing this facet value.\n- `alpha`.\n  Retrieve facet values alphabetically.\nThis setting doesn't influence how facet values are displayed in your UI (see `renderingContent`).\nFor more information, see [facet value display](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/facet-display/js).\n",
    default: 'count',
  }),
)

export type SortFacetValuesBy = Static<typeof SortFacetValuesBySchema>

export const AttributeCriteriaComputedByMinProximitySchema = Type.Optional(
  Type.Boolean({
    ref: 'attributeCriteriaComputedByMinProximity',
    description:
      'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
    default: false,
  }),
)

export type AttributeCriteriaComputedByMinProximity = Static<
  typeof AttributeCriteriaComputedByMinProximitySchema
>

export const AttributeCriteriaComputedBySchema = Type.Optional(
  Type.Union([Type.Literal('minProximity'), Type.Literal('best'), Type.Literal('sum')], {
    ref: 'attributeCriteriaComputedBy',
    description:
      "Strategy for computing the Attribute ranking criterion.\nThis mainly affects multi-word queries with matches in more than one attribute.\n\nThe `ranking` setting decides whether `best` takes effect.\nWhen Attribute comes after Proximity, which is the default order, the engine always uses the `minProximity` strategy and ignores `best`.\nTo select `best`, move Attribute before Proximity in `ranking`.\nThe `sum` strategy applies in both orders.\n\n- `minProximity`.\n  Pick the best matching attribute from the attributes that form the best proximity score.\n  On an ordered attribute, the match position breaks ties.\n- `best`.\n  Pick the best matching attribute from all attributes that match any query word.\n  On an ordered attribute, the match position breaks ties.\n- `sum`.\n  Add up a score for every query word instead of picking one attribute.\n  Each word's score comes from the attribute it matched, and from its position in that attribute when the attribute is ordered.\n  A query word that matches nothing adds a large penalty.\n  A record with a lower total ranks higher.\n  A record therefore cannot rank high only because one word of a multi-word query matched a top attribute.\n  Use `sum` with short, relevant attributes, and set long-text attributes to unordered.\n",
    default: 'best',
  }),
)

export type AttributeCriteriaComputedBy = Static<typeof AttributeCriteriaComputedBySchema>

export const OrderSchema = Type.Array(Type.String(), {
  ref: 'order',
  description:
    'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
})

export type Order = Static<typeof OrderSchema>

export const FacetsSchema = Type.Object(
  { order: Type.Optional(OrderSchema) },
  { ref: 'facets', additionalProperties: false, description: 'Order of facet names.' },
)

export type Facets = Static<typeof FacetsSchema>

export const SortRemainingBySchema = Type.Union(
  [Type.Literal('count'), Type.Literal('alpha'), Type.Literal('hidden')],
  {
    ref: 'sortRemainingBy',
    description:
      "Order of facet values that aren't explicitly positioned with the `order` setting.\n\n- `count`.\n  Order remaining facet values by decreasing count.\n  The count is the number of matching records containing this facet value.\n\n- `alpha`.\n  Sort facet values alphabetically.\n\n- `hidden`.\n  Don't show facet values that aren't explicitly positioned.\n",
  },
)

export type SortRemainingBy = Static<typeof SortRemainingBySchema>

export const HideSchema = Type.Array(Type.String(), {
  ref: 'hide',
  description: 'Hide facet values.',
})

export type Hide = Static<typeof HideSchema>

export const ValueSchema = Type.Object(
  {
    order: Type.Optional(OrderSchema),
    sortRemainingBy: Type.Optional(SortRemainingBySchema),
    hide: Type.Optional(HideSchema),
  },
  { ref: 'value', additionalProperties: false },
)

export type Value = Static<typeof ValueSchema>

export const ValuesSchema = Type.Record(Type.String(), ValueSchema, {
  ref: 'values',
  description: 'Order of facet values. One object for each facet.',
})

export type Values = Static<typeof ValuesSchema>

export const FacetOrderingSchema = Type.Object(
  { facets: Type.Optional(FacetsSchema), values: Type.Optional(ValuesSchema) },
  {
    ref: 'facetOrdering',
    additionalProperties: false,
    description: 'Order of facet names and facet values in your UI.',
  },
)

export type FacetOrdering = Static<typeof FacetOrderingSchema>

export const RedirectURLSchema = Type.Object(
  { url: Type.Optional(Type.String()) },
  { ref: 'redirectURL', additionalProperties: false, description: 'The redirect rule container.' },
)

export type RedirectURL = Static<typeof RedirectURLSchema>

export const BannerImageUrlSchema = Type.Object(
  { url: Type.Optional(Type.String()) },
  {
    ref: 'bannerImageUrl',
    additionalProperties: false,
    description: 'URL for an image to show inside a banner.',
  },
)

export type BannerImageUrl = Static<typeof BannerImageUrlSchema>

export const BannerImageSchema = Type.Object(
  { urls: Type.Optional(Type.Array(BannerImageUrlSchema)), title: Type.Optional(Type.String()) },
  {
    ref: 'bannerImage',
    additionalProperties: false,
    description: 'Image to show inside a banner.',
  },
)

export type BannerImage = Static<typeof BannerImageSchema>

export const BannerLinkSchema = Type.Object(
  { url: Type.Optional(Type.String()) },
  {
    ref: 'bannerLink',
    additionalProperties: false,
    description: 'Link for a banner defined in the Merchandising Studio.',
  },
)

export type BannerLink = Static<typeof BannerLinkSchema>

export const BannerSchema = Type.Object(
  { image: Type.Optional(BannerImageSchema), link: Type.Optional(BannerLinkSchema) },
  {
    ref: 'banner',
    additionalProperties: false,
    description: 'Banner with image and link to redirect users.',
  },
)

export type Banner = Static<typeof BannerSchema>

export const BannersSchema = Type.Array(BannerSchema, {
  ref: 'banners',
  description: 'Banners defined in the Merchandising Studio for a given search.',
})

export type Banners = Static<typeof BannersSchema>

export const ResultCardSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether to show the Result Card for the current search.' }),
    ),
  },
  {
    ref: 'resultCard',
    additionalProperties: false,
    description: 'Agent Studio Result Card to display for a given search.',
  },
)

export type ResultCard = Static<typeof ResultCardSchema>

export const WidgetsSchema = Type.Object(
  { banners: Type.Optional(BannersSchema), resultCard: Type.Optional(ResultCardSchema) },
  {
    ref: 'widgets',
    additionalProperties: false,
    description: 'Widgets returned from any rules that are applied to the current search.',
  },
)

export type Widgets = Static<typeof WidgetsSchema>

export const RenderingContentSchema = Type.Object(
  {
    facetOrdering: Type.Optional(FacetOrderingSchema),
    redirect: Type.Optional(RedirectURLSchema),
    widgets: Type.Optional(WidgetsSchema),
  },
  {
    ref: 'renderingContent',
    additionalProperties: false,
    description:
      'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
  },
)

export type RenderingContent = Static<typeof RenderingContentSchema>

export const EnableReRankingSchema = Type.Optional(
  Type.Boolean({
    ref: 'enableReRanking',
    description:
      'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
    default: true,
  }),
)

export type EnableReRanking = Static<typeof EnableReRankingSchema>

export const ReRankingApplyFilterSchema = Type.Cyclic(
  {
    ReRankingApplyFilterSchema: Type.Union(
      [Type.Array(Type.Ref('ReRankingApplyFilterSchema')), Type.String()],
      {
        description:
          'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
      },
    ),
  },
  'ReRankingApplyFilterSchema',
  { ref: 'reRankingApplyFilter' },
)

export type ReRankingApplyFilter = Static<typeof ReRankingApplyFilterSchema>

export const IndexSettingsAsSearchParamsSchema = Type.Object(
  {
    attributesToRetrieve: Type.Optional(AttributesToRetrieveSchema),
    ranking: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
        default: ['typo', 'geo', 'words', 'filters', 'proximity', 'attribute', 'exact', 'custom'],
      }),
    ),
    relevancyStrictness: Type.Optional(RelevancyStrictnessSchema),
    attributesToHighlight: Type.Optional(AttributesToHighlightSchema),
    attributesToSnippet: Type.Optional(AttributesToSnippetSchema),
    highlightPreTag: Type.Optional(HighlightPreTagSchema),
    highlightPostTag: Type.Optional(HighlightPostTagSchema),
    snippetEllipsisText: Type.Optional(SnippetEllipsisTextSchema),
    restrictHighlightAndSnippetArrays: Type.Optional(RestrictHighlightAndSnippetArraysSchema),
    hitsPerPage: Type.Optional(HitsPerPageSchema),
    minWordSizefor1Typo: Type.Optional(MinWordSizefor1TypoSchema),
    minWordSizefor2Typos: Type.Optional(MinWordSizefor2TyposSchema),
    typoTolerance: Type.Optional(TypoToleranceSchema),
    allowTyposOnNumericTokens: Type.Optional(AllowTyposOnNumericTokensSchema),
    disableTypoToleranceOnAttributes: Type.Optional(DisableTypoToleranceOnAttributesSchema),
    ignorePlurals: Type.Optional(IgnorePluralsSchema),
    removeStopWords: Type.Optional(RemoveStopWordsSchema),
    queryLanguages: Type.Optional(QueryLanguagesSchema),
    decompoundQuery: Type.Optional(DecompoundQuerySchema),
    enableRules: Type.Optional(EnableRulesSchema),
    enablePersonalization: Type.Optional(EnablePersonalizationSchema),
    queryType: Type.Optional(QueryTypeSchema),
    removeWordsIfNoResults: Type.Optional(RemoveWordsIfNoResultsSchema),
    mode: Type.Optional(ModeSchema),
    semanticSearch: Type.Optional(SemanticSearchSchema),
    advancedSyntax: Type.Optional(AdvancedSyntaxSchema),
    optionalWords: Type.Optional(OptionalWordsSchema),
    disableExactOnAttributes: Type.Optional(DisableExactOnAttributesSchema),
    exactOnSingleWordQuery: Type.Optional(ExactOnSingleWordQuerySchema),
    alternativesAsExact: Type.Optional(IndexSettingsAlternativesAsExactSchema),
    advancedSyntaxFeatures: Type.Optional(IndexSettingsAdvancedSyntaxFeaturesSchema),
    distinct: Type.Optional(DistinctSchema),
    replaceSynonymsInHighlight: Type.Optional(ReplaceSynonymsInHighlightSchema),
    minProximity: Type.Optional(MinProximitySchema),
    responseFields: Type.Optional(ResponseFieldsSchema),
    maxValuesPerFacet: Type.Optional(MaxValuesPerFacetSchema),
    sortFacetValuesBy: Type.Optional(SortFacetValuesBySchema),
    attributeCriteriaComputedByMinProximity: Type.Optional(
      AttributeCriteriaComputedByMinProximitySchema,
    ),
    attributeCriteriaComputedBy: Type.Optional(AttributeCriteriaComputedBySchema),
    renderingContent: Type.Optional(RenderingContentSchema),
    enableReRanking: Type.Optional(EnableReRankingSchema),
    reRankingApplyFilter: Type.Optional(Type.Union([ReRankingApplyFilterSchema, Type.Null()])),
  },
  { ref: 'indexSettingsAsSearchParams', additionalProperties: false },
)

export type IndexSettingsAsSearchParams = Static<typeof IndexSettingsAsSearchParamsSchema>

export const AllowReRankingOnPersonalizationSchema = Type.Optional(
  Type.Boolean({
    ref: 'allowReRankingOnPersonalization',
    description:
      "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
    default: false,
  }),
)

export type AllowReRankingOnPersonalization = Static<typeof AllowReRankingOnPersonalizationSchema>

export const SearchParamsAllowReRankingSchema = Type.Object(
  { allowReRankingOnPersonalization: Type.Optional(AllowReRankingOnPersonalizationSchema) },
  { ref: 'searchParamsAllowReRanking', additionalProperties: false },
)

export type SearchParamsAllowReRanking = Static<typeof SearchParamsAllowReRankingSchema>

export const SearchParamsObjectSchema = Type.Intersect(
  [BaseSearchParamsSchema, IndexSettingsAsSearchParamsSchema, SearchParamsAllowReRankingSchema],
  {
    ref: 'searchParamsObject',
    description: 'Each parameter value, including the `query` must not be larger than 512 bytes.',
  },
)

export type SearchParamsObject = Static<typeof SearchParamsObjectSchema>

export const SearchParamsSchema = Type.Union([SearchParamsStringSchema, SearchParamsObjectSchema], {
  ref: 'searchParams',
})

export type SearchParams = Static<typeof SearchParamsSchema>

export const ProcessingTimeMSSchema = Type.Integer({
  ref: 'processingTimeMS',
  description: 'Time the server took to process the request, in milliseconds.',
  examples: [20],
})

export type ProcessingTimeMS = Static<typeof ProcessingTimeMSSchema>

export const RedirectRuleIndexMetadataSchema = Type.Object(
  {
    source: Type.String({ description: 'Source index for the redirect rule.' }),
    dest: Type.String({ description: 'Destination index for the redirect rule.' }),
    reason: Type.String({ description: 'Reason for the redirect rule.' }),
    succeed: Type.Boolean({ description: 'Redirect rule status.' }),
    data: Type.Object({ ruleObjectID: Type.String() }, { description: 'Redirect rule data.' }),
  },
  { ref: 'RedirectRuleIndexMetadata' },
)

export type RedirectRuleIndexMetadata = Static<typeof RedirectRuleIndexMetadataSchema>

export const UserDataSchema = Type.Optional(
  Type.Any({
    ref: 'userData',
    description: 'An object with custom data.\n\nYou can store up to 32kB as custom data.\n',
    examples: [{ settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' }],
    default: {},
  }),
)

export type UserData = Static<typeof UserDataSchema>

export const BaseSearchResponseSchema = Type.Object(
  {
    abTestID: Type.Optional(
      Type.Integer({
        description:
          'A/B test ID. This is only included in the response for indices that are part of an A/B test.',
      }),
    ),
    abTestVariantID: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Variant ID. This is only included in the response for indices that are part of an A/B test.',
      }),
    ),
    aroundLatLng: Type.Optional(
      Type.String({
        pattern: '^(-?\\d+(\\.\\d+)?),\\s*(-?\\d+(\\.\\d+)?)$',
        description: 'Computed geographical location.',
        examples: ['40.71,-74.01'],
      }),
    ),
    automaticRadius: Type.Optional(
      Type.String({
        description: 'Distance from a central coordinate provided by `aroundLatLng`.',
      }),
    ),
    exhaustive: Type.Optional(
      Type.Object(
        {
          facetsCount: Type.Optional(
            Type.Boolean({
              description:
                'Whether the facet count is exhaustive (`true`) or approximate (`false`). See the [related discussion](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
            }),
          ),
          facetValues: Type.Optional(
            Type.Boolean({
              description: 'The value is `false` if not all facet values are retrieved.',
            }),
          ),
          nbHits: Type.Optional(
            Type.Boolean({
              description:
                'Whether the `nbHits` is exhaustive (`true`) or approximate (`false`). When the query takes more than 50ms to be processed, the engine makes an approximation. This can happen when using complex filters on millions of records, when typo-tolerance was not exhaustive, or when enough hits have been retrieved (for example, after the engine finds 10,000 exact matches). `nbHits` is reported as non-exhaustive whenever an approximation is made, even if the approximation didn’t, in the end, impact the exhaustivity of the query.',
            }),
          ),
          rulesMatch: Type.Optional(
            Type.Boolean({
              description:
                'Rules matching exhaustivity. The value is `false` if rules were enable for this query, and could not be fully processed due a timeout. This is generally caused by the number of alternatives (such as typos) which is too large.',
            }),
          ),
          typo: Type.Optional(
            Type.Boolean({
              description:
                'Whether the typo search was exhaustive (`true`) or approximate (`false`). An approximation is done when the typo search query part takes more than 10% of the query budget (ie. 5ms by default) to be processed (this can happen when a lot of typo alternatives exist for the query). This field will not be included when typo-tolerance is entirely disabled.',
            }),
          ),
        },
        {
          description:
            'Whether certain properties of the search response are calculated exhaustive (exact) or approximated.',
        },
      ),
    ),
    appliedRules: Type.Optional(
      Type.Array(Type.Object({}), { description: 'Rules applied to the query.' }),
    ),
    exhaustiveFacetsCount: Type.Optional(
      Type.Boolean({
        description: 'See the `facetsCount` field of the `exhaustive` object in the response.',
        deprecated: true,
      }),
    ),
    exhaustiveNbHits: Type.Optional(
      Type.Boolean({
        description: 'See the `nbHits` field of the `exhaustive` object in the response.',
        deprecated: true,
      }),
    ),
    exhaustiveTypo: Type.Optional(
      Type.Boolean({
        description: 'See the `typo` field of the `exhaustive` object in the response.',
        deprecated: true,
      }),
    ),
    facets: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.Integer()), {
        description: 'Facet counts.',
        examples: [{ category: { food: 1, tech: 42 } }],
      }),
    ),
    facets_stats: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          min: Type.Optional(Type.Number({ description: 'Minimum value in the results.' })),
          max: Type.Optional(Type.Number({ description: 'Maximum value in the results.' })),
          avg: Type.Optional(Type.Number({ description: 'Average facet value in the results.' })),
          sum: Type.Optional(Type.Number({ description: 'Sum of all values in the results.' })),
        }),
        { description: 'Statistics for numerical facets.' },
      ),
    ),
    index: Type.Optional(
      Type.String({ description: 'Index name used for the query.', examples: ['indexName'] }),
    ),
    indexUsed: Type.Optional(
      Type.String({
        description:
          "Index name used for the query. During A/B testing, the targeted index isn't always the index used by the query.",
        examples: ['indexNameAlt'],
      }),
    ),
    message: Type.Optional(Type.String({ description: 'Warnings about the query.' })),
    nbSortedHits: Type.Optional(
      Type.Integer({
        description: 'Number of hits selected and sorted by the relevant sort algorithm.',
        examples: [20],
      }),
    ),
    parsedQuery: Type.Optional(
      Type.String({
        description:
          'Post-[normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/#what-does-normalization-mean) query string that will be searched.',
        examples: ['george clo'],
      }),
    ),
    processingTimeMS: Type.Optional(ProcessingTimeMSSchema),
    processingTimingsMS: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Experimental. List of processing steps and their times, in milliseconds. You can use this list to investigate performance issues.',
        },
      ),
    ),
    queryAfterRemoval: Type.Optional(
      Type.String({
        description:
          'Markup text indicating which parts of the original query have been removed to retrieve a non-empty result set.',
      }),
    ),
    redirect: Type.Optional(
      Type.Object(
        { index: Type.Optional(Type.Array(RedirectRuleIndexMetadataSchema)) },
        {
          description:
            '[Redirect results to a URL](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/redirects), this this parameter is for internal use only.\n',
        },
      ),
    ),
    renderingContent: Type.Optional(RenderingContentSchema),
    serverTimeMS: Type.Optional(
      Type.Integer({
        description: 'Time the server took to process the request, in milliseconds.',
        examples: [20],
      }),
    ),
    serverUsed: Type.Optional(
      Type.String({
        description: 'Host name of the server that processed the request.',
        examples: ['c2-uk-3.algolia.net'],
      }),
    ),
    userData: Type.Optional(UserDataSchema),
    queryID: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the query. This is used for [click analytics](https://www.algolia.com/doc/guides/analytics/click-analytics).',
        examples: ['a00dbc80a8d13c4565a442e7e2dca80a'],
      }),
    ),
    _automaticInsights: Type.Optional(
      Type.Boolean({
        description: 'Whether automatic events collection is enabled for the application.',
      }),
    ),
  },
  { ref: 'baseSearchResponse' },
)

export type BaseSearchResponse = Static<typeof BaseSearchResponseSchema>

export const NbHitsSchema = Type.Integer({
  ref: 'nbHits',
  description: 'Number of results (hits).',
  examples: [20],
})

export type NbHits = Static<typeof NbHitsSchema>

export const NbPagesSchema = Type.Integer({
  ref: 'nbPages',
  description: 'Number of pages of results.',
  examples: [1],
})

export type NbPages = Static<typeof NbPagesSchema>

export const SearchPaginationSchema = Type.Object(
  {
    page: Type.Optional(PageSchema),
    nbHits: Type.Optional(NbHitsSchema),
    nbPages: Type.Optional(NbPagesSchema),
    hitsPerPage: Type.Optional(HitsPerPageSchema),
  },
  { ref: 'SearchPagination', additionalProperties: false },
)

export type SearchPagination = Static<typeof SearchPaginationSchema>

export const ObjectIDSchema = Type.String({
  ref: 'objectID',
  description: 'Unique record identifier.',
  examples: ['test-record-123'],
})

export type ObjectID = Static<typeof ObjectIDSchema>

export const HighlightedValueSchema = Type.String({
  ref: 'highlightedValue',
  description: 'Highlighted attribute value, including HTML tags.',
  examples: ['<em>George</em> <em>Clo</em>oney'],
})

export type HighlightedValue = Static<typeof HighlightedValueSchema>

export const MatchLevelSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('partial'), Type.Literal('full')],
  { ref: 'matchLevel', description: 'Whether the whole query string matches or only a part.' },
)

export type MatchLevel = Static<typeof MatchLevelSchema>

export const HighlightResultOptionSchema = Type.Object(
  {
    value: HighlightedValueSchema,
    matchLevel: MatchLevelSchema,
    matchedWords: Type.Array(Type.String(), {
      description: 'List of matched words from the search query.',
      examples: [['action']],
    }),
    fullyHighlighted: Type.Optional(
      Type.Boolean({ description: 'Whether the entire attribute value is highlighted.' }),
    ),
  },
  {
    ref: 'highlightResultOption',
    additionalProperties: false,
    description: 'Surround words that match the query with HTML tags for highlighting.',
  },
)

export type HighlightResultOption = Static<typeof HighlightResultOptionSchema>

export const HighlightResultMapSchema = Type.Cyclic(
  {
    HighlightResultSchema: Type.Union([
      HighlightResultOptionSchema,
      Type.Ref('HighlightResultMapSchema'),
      Type.Ref('HighlightResultArraySchema'),
    ]),
    HighlightResultArraySchema: Type.Array(Type.Ref('HighlightResultSchema'), {
      description: 'Surround words that match the query with HTML tags for highlighting.',
    }),
    HighlightResultMapSchema: Type.Record(Type.String(), Type.Ref('HighlightResultSchema'), {
      description: 'Surround words that match the query with HTML tags for highlighting.',
    }),
  },
  'HighlightResultMapSchema',
  { ref: 'highlightResultMap' },
)

export type HighlightResultMap = Static<typeof HighlightResultMapSchema>

export const HighlightResultSchema = Type.Cyclic(
  {
    HighlightResultMapSchema: Type.Record(Type.String(), Type.Ref('HighlightResultSchema'), {
      description: 'Surround words that match the query with HTML tags for highlighting.',
    }),
    HighlightResultArraySchema: Type.Array(Type.Ref('HighlightResultSchema'), {
      description: 'Surround words that match the query with HTML tags for highlighting.',
    }),
    HighlightResultSchema: Type.Union([
      HighlightResultOptionSchema,
      Type.Ref('HighlightResultMapSchema'),
      Type.Ref('HighlightResultArraySchema'),
    ]),
  },
  'HighlightResultSchema',
  { ref: 'highlightResult' },
)

export type HighlightResult = Static<typeof HighlightResultSchema>

export const HighlightResultArraySchema = Type.Cyclic(
  {
    HighlightResultMapSchema: Type.Record(Type.String(), Type.Ref('HighlightResultSchema'), {
      description: 'Surround words that match the query with HTML tags for highlighting.',
    }),
    HighlightResultSchema: Type.Union([
      HighlightResultOptionSchema,
      Type.Ref('HighlightResultMapSchema'),
      Type.Ref('HighlightResultArraySchema'),
    ]),
    HighlightResultArraySchema: Type.Array(Type.Ref('HighlightResultSchema'), {
      description: 'Surround words that match the query with HTML tags for highlighting.',
    }),
  },
  'HighlightResultArraySchema',
  { ref: 'highlightResultArray' },
)

export type HighlightResultArray = Static<typeof HighlightResultArraySchema>

export const SnippetResultOptionSchema = Type.Object(
  { value: HighlightedValueSchema, matchLevel: MatchLevelSchema },
  {
    ref: 'snippetResultOption',
    additionalProperties: false,
    description: 'Snippets that show the context around a matching search query.',
  },
)

export type SnippetResultOption = Static<typeof SnippetResultOptionSchema>

export const SnippetResultMapSchema = Type.Cyclic(
  {
    SnippetResultSchema: Type.Union([
      SnippetResultOptionSchema,
      Type.Ref('SnippetResultMapSchema'),
      Type.Ref('SnippetResultArraySchema'),
    ]),
    SnippetResultArraySchema: Type.Array(Type.Ref('SnippetResultSchema'), {
      description: 'Snippets that show the context around a matching search query.',
    }),
    SnippetResultMapSchema: Type.Record(Type.String(), Type.Ref('SnippetResultSchema'), {
      description: 'Snippets that show the context around a matching search query.',
    }),
  },
  'SnippetResultMapSchema',
  { ref: 'snippetResultMap' },
)

export type SnippetResultMap = Static<typeof SnippetResultMapSchema>

export const SnippetResultSchema = Type.Cyclic(
  {
    SnippetResultMapSchema: Type.Record(Type.String(), Type.Ref('SnippetResultSchema'), {
      description: 'Snippets that show the context around a matching search query.',
    }),
    SnippetResultArraySchema: Type.Array(Type.Ref('SnippetResultSchema'), {
      description: 'Snippets that show the context around a matching search query.',
    }),
    SnippetResultSchema: Type.Union([
      SnippetResultOptionSchema,
      Type.Ref('SnippetResultMapSchema'),
      Type.Ref('SnippetResultArraySchema'),
    ]),
  },
  'SnippetResultSchema',
  { ref: 'snippetResult' },
)

export type SnippetResult = Static<typeof SnippetResultSchema>

export const SnippetResultArraySchema = Type.Cyclic(
  {
    SnippetResultMapSchema: Type.Record(Type.String(), Type.Ref('SnippetResultSchema'), {
      description: 'Snippets that show the context around a matching search query.',
    }),
    SnippetResultSchema: Type.Union([
      SnippetResultOptionSchema,
      Type.Ref('SnippetResultMapSchema'),
      Type.Ref('SnippetResultArraySchema'),
    ]),
    SnippetResultArraySchema: Type.Array(Type.Ref('SnippetResultSchema'), {
      description: 'Snippets that show the context around a matching search query.',
    }),
  },
  'SnippetResultArraySchema',
  { ref: 'snippetResultArray' },
)

export type SnippetResultArray = Static<typeof SnippetResultArraySchema>

export const MatchedGeoLocationSchema = Type.Object(
  {
    lat: Type.Optional(Type.Number({ description: 'Latitude of the matched location.' })),
    lng: Type.Optional(Type.Number({ description: 'Longitude of the matched location.' })),
    distance: Type.Optional(
      Type.Integer({
        description: 'Distance between the matched location and the search location (in meters).',
      }),
    ),
  },
  { ref: 'matchedGeoLocation' },
)

export type MatchedGeoLocation = Static<typeof MatchedGeoLocationSchema>

export const PersonalizationSchema = Type.Object(
  {
    filtersScore: Type.Optional(Type.Integer({ description: 'The score of the filters.' })),
    rankingScore: Type.Optional(Type.Integer({ description: 'The score of the ranking.' })),
    score: Type.Optional(Type.Integer({ description: 'The score of the event.' })),
  },
  { ref: 'personalization' },
)

export type Personalization = Static<typeof PersonalizationSchema>

export const RankingInfoSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Whether a filter matched the query.' }),
    ),
    firstMatchedWord: Type.Integer({
      minimum: 0,
      description:
        'Position of the first matched word in the best matching attribute of the record.',
    }),
    geoDistance: Type.Integer({
      minimum: 0,
      description:
        'Distance between the geo location in the search query and the best matching geo location in the record, divided by the geo precision (in meters).',
    }),
    geoPrecision: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Precision used when computing the geo distance, in meters.',
      }),
    ),
    matchedGeoLocation: Type.Optional(MatchedGeoLocationSchema),
    personalization: Type.Optional(PersonalizationSchema),
    nbExactWords: Type.Integer({ minimum: 0, description: 'Number of exactly matched words.' }),
    nbTypos: Type.Integer({
      minimum: 0,
      description: 'Number of typos encountered when matching the record.',
    }),
    promoted: Type.Optional(
      Type.Boolean({ description: 'Whether the record was promoted by a rule.' }),
    ),
    proximityDistance: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Number of words between multiple matches in the query plus 1. For single word queries, `proximityDistance` is 0.',
      }),
    ),
    userScore: Type.Integer({
      description:
        'Overall ranking of the record, expressed as a single integer. This attribute is internal.',
    }),
    words: Type.Optional(Type.Integer({ minimum: 1, description: 'Number of matched words.' })),
    promotedByReRanking: Type.Optional(
      Type.Boolean({ description: 'Whether the record is re-ranked.' }),
    ),
  },
  {
    ref: 'rankingInfo',
    additionalProperties: false,
    description: "Object with detailed information about the record's ranking.",
  },
)

export type RankingInfo = Static<typeof RankingInfoSchema>

export const DistinctSeqIDSchema = Type.Integer({ ref: 'distinctSeqID' })

export type DistinctSeqID = Static<typeof DistinctSeqIDSchema>

export const HitSchema = Type.Object(
  {
    objectID: ObjectIDSchema,
    _highlightResult: Type.Optional(HighlightResultMapSchema),
    _snippetResult: Type.Optional(SnippetResultMapSchema),
    _rankingInfo: Type.Optional(RankingInfoSchema),
    _distinctSeqID: Type.Optional(DistinctSeqIDSchema),
  },
  {
    ref: 'hit',
    description:
      'Search result.\n\nA hit is a record from your index, augmented with special attributes for highlighting, snippeting, and ranking.\n',
  },
)

export type Hit = Static<typeof HitSchema>

export const QueryCategorizationTypeSchema = Type.Union(
  [Type.Literal('narrow'), Type.Literal('broad'), Type.Literal('ambiguous'), Type.Literal('none')],
  { ref: 'queryCategorization_type', description: 'Classification of the query scope.' },
)

export type QueryCategorizationType = Static<typeof QueryCategorizationTypeSchema>

export const CategoryPredictionBinSchema = Type.Union(
  [
    Type.Literal('certain'),
    Type.Literal('very high'),
    Type.Literal('high'),
    Type.Literal('low'),
    Type.Literal('very low'),
  ],
  { ref: 'categoryPrediction_bin', description: 'Confidence level of the category prediction.' },
)

export type CategoryPredictionBin = Static<typeof CategoryPredictionBinSchema>

export const HierarchyPathEntrySchema = Type.Object(
  {
    facetName: Type.Optional(
      Type.String({
        description:
          'Facet attribute name at this hierarchy level, for example, `categories.lvl0`.',
      }),
    ),
    facetValue: Type.Optional(
      Type.String({ description: 'Facet value at this level of the category hierarchy.' }),
    ),
    depth: Type.Optional(
      Type.Integer({ description: 'Depth level in the category hierarchy, starting at 0.' }),
    ),
  },
  { ref: 'hierarchyPathEntry' },
)

export type HierarchyPathEntry = Static<typeof HierarchyPathEntrySchema>

export const CategoryPredictionSchema = Type.Object(
  {
    bin: Type.Optional(CategoryPredictionBinSchema),
    hierarchyPath: Type.Optional(
      Type.Array(HierarchyPathEntrySchema, {
        description: 'Ordered list of category levels from root to the predicted category.',
      }),
    ),
  },
  { ref: 'categoryPrediction' },
)

export type CategoryPrediction = Static<typeof CategoryPredictionSchema>

export const AutoFilteringFilterEntrySchema = Type.Union(
  [Type.String(), Type.Array(Type.String())],
  { ref: 'autoFilteringFilterEntry' },
)

export type AutoFilteringFilterEntry = Static<typeof AutoFilteringFilterEntrySchema>

export const AutoFilteringResultSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether automatic filtering was applied to this query.' }),
    ),
    maxDepth: Type.Optional(
      Type.Integer({ description: 'Maximum category hierarchy depth used for filtering.' }),
    ),
    facetFilters: Type.Optional(
      Type.Array(AutoFilteringFilterEntrySchema, {
        description: 'Facet filters automatically applied to the query.',
      }),
    ),
    optionalFilters: Type.Optional(
      Type.Array(AutoFilteringFilterEntrySchema, {
        description: 'Optional filters automatically applied to boost relevant categories.',
      }),
    ),
  },
  {
    ref: 'autoFilteringResult',
    description: 'Result of automatic filtering applied by Query Categorization.',
  },
)

export type AutoFilteringResult = Static<typeof AutoFilteringResultSchema>

export const QueryCategorizationSchema = Type.Object(
  {
    normalizedQuery: Type.Optional(
      Type.String({
        description: 'Processed and normalized version of the original search query.',
      }),
    ),
    count: Type.Optional(
      Type.Integer({
        description:
          'Number of times this normalized query was observed during the training window.',
      }),
    ),
    type: Type.Optional(QueryCategorizationTypeSchema),
    categories: Type.Optional(
      Type.Array(CategoryPredictionSchema, {
        description: 'List of category predictions with confidence levels.',
      }),
    ),
    autofiltering: Type.Optional(AutoFilteringResultSchema),
  },
  {
    ref: 'queryCategorization',
    description:
      'Query Categorization prediction returned by the AI model.\nThis field is empty when the model cannot categorize the query.\nSee [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/).\n',
  },
)

export type QueryCategorization = Static<typeof QueryCategorizationSchema>

export const ResponseExtensionsSchema = Type.Object(
  { queryCategorization: Type.Optional(QueryCategorizationSchema) },
  {
    ref: 'responseExtensions',
    description:
      'AI-generated metadata returned alongside search results.\nPresent when Algolia AI features such as [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) are enabled.\n',
  },
)

export type ResponseExtensions = Static<typeof ResponseExtensionsSchema>

export const SearchHitsSchema = Type.Object(
  {
    hits: Type.Array(HitSchema, {
      description:
        'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
    }),
    query: Type.Optional(QuerySchema),
    params: Type.Optional(
      Type.String({
        description: 'URL-encoded string of all search parameters.',
        examples: ['query=a&hitsPerPage=20'],
      }),
    ),
    extensions: Type.Optional(ResponseExtensionsSchema),
  },
  { ref: 'searchHits' },
)

export type SearchHits = Static<typeof SearchHitsSchema>

export const SearchResponseSchema = Type.Intersect(
  [BaseSearchResponseSchema, SearchPaginationSchema, SearchHitsSchema],
  { ref: 'searchResponse' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const IndexNameSchema = Type.String({
  ref: 'indexName',
  description: 'Index name (case-sensitive).',
  examples: ['products'],
})

export type IndexName = Static<typeof IndexNameSchema>

export const SearchTypeDefaultSchema = Type.Optional(
  Type.Literal('default', {
    ref: 'searchTypeDefault',
    description:
      '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
    default: 'default',
  }),
)

export type SearchTypeDefault = Static<typeof SearchTypeDefaultSchema>

export const SearchExtensionsQueryCategorizationSchema = Type.Object(
  {
    enableCategoriesRetrieval: Type.Optional(
      Type.Boolean({
        description:
          'Whether to retrieve category predictions in the response `extensions.queryCategorization` field.',
        default: false,
      }),
    ),
    enableAutoFiltering: Type.Optional(
      Type.Boolean({
        description:
          'Whether to automatically apply category-based filters and boosts to search results.',
        default: false,
      }),
    ),
  },
  {
    ref: 'searchExtensionsQueryCategorization',
    description:
      'Parameters for the [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) AI feature.',
  },
)

export type SearchExtensionsQueryCategorization = Static<
  typeof SearchExtensionsQueryCategorizationSchema
>

export const SearchExtensionsSchema = Type.Object(
  { queryCategorization: Type.Optional(SearchExtensionsQueryCategorizationSchema) },
  {
    ref: 'searchExtensions',
    description:
      'Additional parameters for Algolia AI features.\nUsed to enable [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) and other AI-powered capabilities.\n',
  },
)

export type SearchExtensions = Static<typeof SearchExtensionsSchema>

export const SearchForHitsOptionsSchema = Type.Object(
  {
    indexName: IndexNameSchema,
    type: Type.Optional(SearchTypeDefaultSchema),
    extensions: Type.Optional(SearchExtensionsSchema),
  },
  { ref: 'searchForHitsOptions' },
)

export type SearchForHitsOptions = Static<typeof SearchForHitsOptionsSchema>

export const SearchForHitsSchema = Type.Intersect(
  [SearchParamsSchema, SearchForHitsOptionsSchema],
  { ref: 'SearchForHits' },
)

export type SearchForHits = Static<typeof SearchForHitsSchema>

export const FacetQuerySchema = Type.Optional(
  Type.String({
    ref: 'facetQuery',
    description: "Text to search inside the facet's values.",
    examples: ['george'],
    default: '',
  }),
)

export type FacetQuery = Static<typeof FacetQuerySchema>

export const MaxFacetHitsSchema = Type.Optional(
  Type.Integer({
    ref: 'maxFacetHits',
    maximum: 100,
    description:
      'Maximum number of facet values to return when [searching for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).',
    default: 10,
  }),
)

export type MaxFacetHits = Static<typeof MaxFacetHitsSchema>

export const SearchTypeFacetSchema = Type.Optional(
  Type.Literal('facet', {
    ref: 'searchTypeFacet',
    description:
      '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
    default: 'facet',
  }),
)

export type SearchTypeFacet = Static<typeof SearchTypeFacetSchema>

export const SearchForFacetsOptionsSchema = Type.Object(
  {
    facet: Type.String({ description: 'Facet name.' }),
    indexName: IndexNameSchema,
    facetQuery: Type.Optional(FacetQuerySchema),
    maxFacetHits: Type.Optional(MaxFacetHitsSchema),
    type: SearchTypeFacetSchema,
  },
  { ref: 'searchForFacetsOptions' },
)

export type SearchForFacetsOptions = Static<typeof SearchForFacetsOptionsSchema>

export const SearchForFacetsSchema = Type.Intersect(
  [SearchParamsSchema, SearchForFacetsOptionsSchema],
  { ref: 'SearchForFacets' },
)

export type SearchForFacets = Static<typeof SearchForFacetsSchema>

export const SearchQuerySchema = Type.Union([SearchForHitsSchema, SearchForFacetsSchema], {
  ref: 'SearchQuery',
})

export type SearchQuery = Static<typeof SearchQuerySchema>

export const SearchStrategySchema = Type.Union(
  [Type.Literal('none'), Type.Literal('stopIfEnoughMatches')],
  {
    ref: 'searchStrategy',
    description:
      'Strategy for multiple search queries:\n\n- `none`. Run all queries.\n- `stopIfEnoughMatches`. Run the queries one by one, stopping as soon as a query matches at least the `hitsPerPage` number of results.\n',
  },
)

export type SearchStrategy = Static<typeof SearchStrategySchema>

export const SearchForFacetValuesResponseSchema = Type.Object(
  {
    facetHits: Type.Array(
      Type.Object(
        {
          value: Type.String({ description: 'Facet value.', examples: ['Mobile phone'] }),
          highlighted: HighlightedValueSchema,
          count: Type.Integer({
            description:
              'Number of records with this facet value. [The count may be approximated](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'Matching facet values.' },
    ),
    exhaustiveFacetsCount: Type.Boolean({
      description:
        'Whether the facet count is exhaustive (true) or approximate (false).\nFor more information, see [Why are my facet and hit counts not accurate](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).\n',
    }),
    processingTimeMS: Type.Optional(ProcessingTimeMSSchema),
  },
  { ref: 'searchForFacetValuesResponse', additionalProperties: false },
)

export type SearchForFacetValuesResponse = Static<typeof SearchForFacetValuesResponseSchema>

export const SearchResponsePartialSchema = Type.Intersect(
  [
    BaseSearchResponseSchema,
    SearchPaginationSchema,
    Type.Object({
      hits: Type.Optional(
        Type.Array(HitSchema, {
          description:
            'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
        }),
      ),
      query: Type.Optional(QuerySchema),
      params: Type.Optional(
        Type.String({
          description: 'URL-encoded string of all search parameters.',
          examples: ['query=a&hitsPerPage=20'],
        }),
      ),
      extensions: Type.Optional(ResponseExtensionsSchema),
    }),
  ],
  {
    ref: 'searchResponsePartial',
    description:
      'Partial search response returned when the `responseFields` parameter excludes\nfields like `hits`. Contains all possible search response properties but\nnone are required, so it acts as an unconditional fallback during oneOf\ndeserialization.\n',
  },
)

export type SearchResponsePartial = Static<typeof SearchResponsePartialSchema>

export const SearchResultSchema = Type.Union(
  [SearchResponseSchema, SearchForFacetValuesResponseSchema, SearchResponsePartialSchema],
  { ref: 'searchResult' },
)

export type SearchResult = Static<typeof SearchResultSchema>

export const CursorSchema = Type.Object(
  {
    cursor: Type.Optional(
      Type.String({
        description:
          'Cursor to get the next page of the response.\n\nThe parameter must match the value returned in the response of a previous request.\nThe last page of the response does not return a `cursor` attribute.\n',
        examples: ['jMDY3M2MwM2QwMWUxMmQwYWI0ZTN'],
      }),
    ),
  },
  { ref: 'cursor', additionalProperties: false },
)

export type Cursor = Static<typeof CursorSchema>

export const BrowseParamsObjectSchema = Type.Intersect([SearchParamsObjectSchema, CursorSchema], {
  ref: 'browseParamsObject',
})

export type BrowseParamsObject = Static<typeof BrowseParamsObjectSchema>

export const BrowseParamsSchema = Type.Union([BrowseParamsObjectSchema, SearchParamsStringSchema], {
  ref: 'browseParams',
})

export type BrowseParams = Static<typeof BrowseParamsSchema>

export const BrowsePaginationSchema = Type.Object(
  {
    page: Type.Optional(PageSchema),
    nbHits: Type.Optional(NbHitsSchema),
    nbPages: Type.Optional(NbPagesSchema),
    hitsPerPage: Type.Optional(HitsPerPageSchema),
  },
  { ref: 'BrowsePagination', additionalProperties: false },
)

export type BrowsePagination = Static<typeof BrowsePaginationSchema>

export const BrowseResponseSchema = Type.Intersect(
  [BaseSearchResponseSchema, BrowsePaginationSchema, SearchHitsSchema, CursorSchema],
  { ref: 'browseResponse' },
)

export type BrowseResponse = Static<typeof BrowseResponseSchema>

export const CreatedAtSchema = Type.String({
  ref: 'createdAt',
  description: 'Date and time when the object was created, in RFC 3339 format.',
  examples: ['2023-07-04T12:49:15Z'],
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const TaskIDSchema = Type.Integer({
  ref: 'taskID',
  description:
    "Unique identifier of a task.\n\nA successful API response means that a task was added to a queue.\nIt might not run immediately.\nYou can check the task's progress with the [`task` operation](https://www.algolia.com/doc/rest-api/search/get-task) and this task ID.\n",
  examples: [1514562690001],
})

export type TaskID = Static<typeof TaskIDSchema>

export const DeletedAtSchema = Type.String({
  ref: 'deletedAt',
  description: 'Date and time when the object was deleted, in RFC 3339 format.',
  examples: ['2023-06-27T14:42:38.831Z'],
})

export type DeletedAt = Static<typeof DeletedAtSchema>

export const UpdatedAtSchema = Type.String({
  ref: 'updatedAt',
  description: 'Date and time when the object was updated, in RFC 3339 format.',
  examples: ['2023-07-04T12:49:15Z'],
})

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const DeleteByParamsSchema = Type.Object(
  {
    facetFilters: Type.Optional(FacetFiltersSchema),
    filters: Type.Optional(FiltersSchema),
    numericFilters: Type.Optional(NumericFiltersSchema),
    tagFilters: Type.Optional(TagFiltersSchema),
    aroundLatLng: Type.Optional(AroundLatLngSchema),
    aroundRadius: Type.Optional(AroundRadiusSchema),
    insideBoundingBox: Type.Optional(InsideBoundingBoxSchema),
    insidePolygon: Type.Optional(InsidePolygonSchema),
  },
  { ref: 'deleteByParams', additionalProperties: false },
)

export type DeleteByParams = Static<typeof DeleteByParamsSchema>

export const UpdatedAtResponseSchema = Type.Object(
  { taskID: TaskIDSchema, updatedAt: UpdatedAtSchema },
  {
    ref: 'updatedAtResponse',
    additionalProperties: false,
    description: 'Response, taskID, and update timestamp.',
  },
)

export type UpdatedAtResponse = Static<typeof UpdatedAtResponseSchema>

export const ActionSchema = Type.Union(
  [
    Type.Literal('addObject'),
    Type.Literal('updateObject'),
    Type.Literal('partialUpdateObject'),
    Type.Literal('partialUpdateObjectNoCreate'),
    Type.Literal('deleteObject'),
    Type.Literal('delete'),
    Type.Literal('clear'),
  ],
  {
    ref: 'action',
    description:
      'Which indexing operation to perform:\n\n- `addObject`: adds records to an index.\n   Equivalent to the "Add a new record (with auto-generated object ID)" operation.\n- `updateObject`: adds or replaces records in an index.\n   Equivalent to the "Add or replace a record" operation.\n- `partialUpdateObject`: adds or updates attributes within records.\n   Equivalent to the "Add or update attributes" operation with the `createIfNoExists` parameter set to true.\n   (If a record with the specified `objectID` doesn\'t exist in the specified index, this action adds the record to the index).\n- `partialUpdateObjectNoCreate`: same as `partialUpdateObject`, but with `createIfNoExists` set to false.\n   (A record isn\'t added to the index if its `objectID` doesn\'t exist).\n- `deleteObject`: delete records from an index.\n  Equivalent to the "Delete a record" operation.\n- `delete`. Delete an index. Equivalent to the "Delete an index" operation.\n- `clear`: delete all records from an index. Equivalent to the "Delete all records from an index operation".\n',
  },
)

export type Action = Static<typeof ActionSchema>

export const BatchWriteParamsSchema = Type.Object(
  {
    requests: Type.Array(
      Type.Object(
        {
          action: ActionSchema,
          body: Type.Object(
            {},
            {
              description: 'Operation arguments (varies with specified `action`).',
              examples: [
                {
                  name: 'Betty Jane McCamey',
                  company: 'Vita Foods Inc.',
                  email: 'betty@mccamey.com',
                },
              ],
            },
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  {
    ref: 'batchWriteParams',
    additionalProperties: false,
    description: 'Batch parameters.',
    examples: [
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
  },
)

export type BatchWriteParams = Static<typeof BatchWriteParamsSchema>

export const ObjectIDsSchema = Type.Array(Type.String(), {
  ref: 'objectIDs',
  description: 'Unique record identifiers.',
  examples: [['record-1', 'record-2']],
})

export type ObjectIDs = Static<typeof ObjectIDsSchema>

export const BatchResponseSchema = Type.Object(
  { taskID: TaskIDSchema, objectIDs: ObjectIDsSchema },
  { ref: 'batchResponse', additionalProperties: false },
)

export type BatchResponse = Static<typeof BatchResponseSchema>

export const BaseIndexSettingsSchema = Type.Object(
  {
    attributesForFaceting: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Attributes used for [faceting](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting).\n\nFacets are attributes that let you categorize search results.\nThey can be used for filtering search results.\nBy default, no attribute is used for faceting.\nAttribute names are case-sensitive.\n\n**Modifiers**\n\n- `filterOnly("ATTRIBUTE")`.\n  Allows the attribute to be used as a filter but doesn\'t evaluate the facet values.\n\n- `searchable("ATTRIBUTE")`.\n  Allows searching for facet values.\n\n- `afterDistinct("ATTRIBUTE")`.\n  Evaluates the facet count _after_ deduplication with `distinct`.\n  This ensures accurate facet counts.\n  You can apply this modifier to searchable facets: `afterDistinct(searchable(ATTRIBUTE))`.\n',
        examples: [
          [
            'author',
            'filterOnly(isbn)',
            'searchable(edition)',
            'afterDistinct(category)',
            'afterDistinct(searchable(publisher))',
          ],
        ],
        default: [],
      }),
    ),
    replicas: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Creates [replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas).\n\nReplicas are copies of a primary index with the same records but different settings, synonyms, or rules.\nIf you want to offer a different ranking or sorting of your search results, you\'ll use replica indices.\nAll index operations on a primary index are automatically forwarded to its replicas.\nTo add a replica index, you must provide the complete set of replicas to this parameter.\nIf you omit a replica from this list, the replica turns into a regular, standalone index that will no longer be synced with the primary index.\n\n**Modifier**\n\n- `virtual("REPLICA")`.\n  Create a virtual replica,\n  Virtual replicas don\'t increase the number of records and are optimized for [Relevant sorting](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n',
        examples: [['virtual(prod_products_price_asc)', 'dev_products_replica']],
        default: [],
      }),
    ),
    paginationLimitedTo: Type.Optional(
      Type.Integer({
        maximum: 20000,
        description:
          "Maximum number of search results that can be obtained through pagination.\n\nHigher pagination limits might slow down your search.\nFor pagination limits above 1,000, the sorting of results beyond the 1,000th hit can't be guaranteed.\n",
        examples: [100],
        default: 1000,
      }),
    ),
    unretrievableAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Attributes that can't be retrieved at query time.\n\nThis can be useful if you want to use an attribute for ranking or to [restrict access](https://www.algolia.com/doc/guides/security/api-keys/how-to/user-restricted-access-to-data),\nbut don't want to include it in the search results.\nAttribute names are case-sensitive.\n",
        examples: [['total_sales']],
        default: [],
      }),
    ),
    disableTypoToleranceOnWords: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Creates a list of [words which require exact matches](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#turn-off-typo-tolerance-for-certain-words).\nThis also turns off [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) for the specified words.\n',
        examples: [['wheel', '1X2BCD']],
        default: [],
      }),
    ),
    attributesToTransliterate: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Attributes, for which you want to support [Japanese transliteration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#japanese-transliteration-and-type-ahead).\n\nTransliteration supports searching in any of the Japanese writing systems.\nTo support transliteration, you must set the indexing language to Japanese.\nAttribute names are case-sensitive.\n',
        examples: [['name', 'description']],
      }),
    ),
    camelCaseAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Attributes for which to split [camel case](https://wikipedia.org/wiki/Camel_case) words.\nAttribute names are case-sensitive.\n',
        examples: [['description']],
        default: [],
      }),
    ),
    decompoundedAttributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Searchable attributes to which Algolia should apply [word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/how-to/customize-segmentation) (decompounding).\nAttribute names are case-sensitive.\n\nCompound words are formed by combining two or more individual words,\nand are particularly prevalent in Germanic languages—for example, "firefighter".\nWith decompounding, the individual components are indexed separately.\n\nYou can specify different lists for different languages.\nDecompounding is supported for these languages:\nDutch (`nl`), German (`de`), Finnish (`fi`), Danish (`da`), Swedish (`sv`), and Norwegian (`no`).\nDecompounding doesn\'t work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won\'t be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n',
          examples: [{ de: ['name'] }],
          default: {},
        },
      ),
    ),
    indexLanguages: Type.Optional(
      Type.Array(SupportedLanguageSchema, {
        description:
          "Languages for language-specific processing steps, such as word detection and dictionary settings.\n\n**Always specify an indexing language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
        examples: [['ja']],
        default: [],
      }),
    ),
    disablePrefixOnAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Searchable attributes for which you want to turn off [prefix matching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/#adjust-prefix-search).\nAttribute names are case-sensitive.\n',
        examples: [['sku']],
        default: [],
      }),
    ),
    allowCompressionOfIntegerArray: Type.Optional(
      Type.Boolean({
        description:
          'Whether arrays with exclusively non-negative integers should be compressed for better performance.\nIf true, the compressed arrays may be reordered.\n',
        default: false,
      }),
    ),
    numericAttributesForFiltering: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Numeric attributes that can be used as [numerical filters](https://www.algolia.com/doc/guides/managing-results/rules/detecting-intent/how-to/applying-a-custom-filter-for-a-specific-query/#numerical-filters).\nAttribute names are case-sensitive.\n\nBy default, all numeric attributes are available as numerical filters.\nFor faster indexing, reduce the number of numeric attributes.\n\nTo turn off filtering for all numeric attributes, specify an attribute that doesn\'t exist in your index, such as `NO_NUMERIC_FILTERING`.\n\n**Modifier**\n\n- `equalOnly("ATTRIBUTE")`.\n  Support only filtering based on equality comparisons `=` and `!=`.\n',
        examples: [['equalOnly(quantity)', 'popularity']],
        default: [],
      }),
    ),
    separatorsToIndex: Type.Optional(
      Type.String({
        description:
          'Control which non-alphanumeric characters are indexed.\n\nBy default, Algolia ignores [non-alphanumeric characters](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes/#handling-non-alphanumeric-characters) like hyphen (`-`), plus (`+`), and parentheses (`(`,`)`).\nTo include such characters, define them with `separatorsToIndex`.\n\nSeparators are all non-letter characters except spaces and currency characters, such as $€£¥.\n\nWith `separatorsToIndex`, Algolia treats separator characters as separate words.\nFor example, in a search for "Disney+", Algolia considers "Disney" and "+" as two separate words.\n',
        examples: ['+#'],
        default: '',
      }),
    ),
    searchableAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Attributes used for searching. Attribute names are case-sensitive.\n\nBy default, all attributes are searchable and the [Attribute](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#attribute) ranking criterion is turned off.\nWith a non-empty list, Algolia only returns results with matches in the selected attributes.\nIn addition, the Attribute ranking criterion is turned on: matches in attributes that are higher in the list of `searchableAttributes` rank first.\nTo make matches in two attributes rank equally, include them in a comma-separated string, such as `"title,alternate_title"`.\nAttributes with the same priority are always unordered.\n\nFor more information, see [Searchable attributes](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/setting-searchable-attributes).\n\n**Modifier**\n\n- `unordered("ATTRIBUTE")`.\n  Ignore the position of a match within the attribute.\n\nWithout a modifier, matches at the beginning of an attribute rank higher than matches at the end.\n',
        examples: [['title,alternative_title', 'author', 'unordered(text)', 'emails.personal']],
        default: [],
      }),
    ),
    userData: Type.Optional(UserDataSchema),
    customNormalization: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.String()), {
        description:
          "Characters and their normalized replacements.\nThis overrides Algolia's default [normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization).\n",
        examples: [{ default: { ä: 'ae', ü: 'ue' } }],
      }),
    ),
    attributeForDistinct: Type.Optional(
      Type.String({
        description:
          'Attribute that should be used to establish groups of results.\nAttribute names are case-sensitive.\n\nAll records with the same value for this attribute are considered a group.\nYou can combine `attributeForDistinct` with the `distinct` search parameter to control\nhow many items per group are included in the search results.\n\nIf you want to use the same attribute also for faceting, use the `afterDistinct` modifier of the `attributesForFaceting` setting.\nThis applies faceting _after_ deduplication, which will result in accurate facet counts.\n',
        examples: ['url'],
      }),
    ),
    maxFacetHits: Type.Optional(MaxFacetHitsSchema),
    keepDiacriticsOnCharacters: Type.Optional(
      Type.String({
        description:
          'Characters for which diacritics should be preserved.\n\nBy default, Algolia removes diacritics from letters.\nFor example, `é` becomes `e`. If this causes issues in your search,\nyou can specify characters that should keep their diacritics.\n',
        examples: ['øé'],
        default: '',
      }),
    ),
    customRanking: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Attributes to use as [custom ranking](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking).\nAttribute names are case-sensitive.\n\nThe custom ranking attributes decide which items are shown first if the other ranking criteria are equal.\n\nRecords with missing values for your selected custom ranking attributes are always sorted last.\nBoolean attributes are sorted based on their alphabetical order.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nIf you use two or more custom ranking attributes,\n[reduce the precision](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking/how-to/controlling-custom-ranking-metrics-precision) of your first attributes,\nor the other attributes will never be applied.\n',
        examples: [['desc(popularity)', 'asc(price)']],
        default: [],
      }),
    ),
  },
  { ref: 'baseIndexSettings', additionalProperties: false },
)

export type BaseIndexSettings = Static<typeof BaseIndexSettingsSchema>

export const IndexSettingsSchema = Type.Intersect(
  [BaseIndexSettingsSchema, IndexSettingsAsSearchParamsSchema],
  { ref: 'indexSettings', description: 'Index settings.' },
)

export type IndexSettings = Static<typeof IndexSettingsSchema>

export const WithPrimarySchema = Type.Object(
  {
    primary: Type.Optional(
      Type.String({
        description: 'Replica indices only: the name of the primary index for this replica.\n',
      }),
    ),
  },
  { ref: 'WithPrimary', additionalProperties: false },
)

export type WithPrimary = Static<typeof WithPrimarySchema>

export const SettingsResponseSchema = Type.Intersect([IndexSettingsSchema, WithPrimarySchema], {
  ref: 'settingsResponse',
})

export type SettingsResponse = Static<typeof SettingsResponseSchema>

export const SynonymTypeSchema = Type.Union(
  [
    Type.Literal('synonym'),
    Type.Literal('onewaysynonym'),
    Type.Literal('altcorrection1'),
    Type.Literal('altcorrection2'),
    Type.Literal('placeholder'),
    Type.Literal('oneWaySynonym'),
    Type.Literal('altCorrection1'),
    Type.Literal('altCorrection2'),
  ],
  { ref: 'SynonymType', description: 'Synonym type.', examples: ['onewaysynonym'] },
)

export type SynonymType = Static<typeof SynonymTypeSchema>

export const SynonymHitSchema = Type.Object(
  {
    objectID: Type.String({
      description: 'Unique identifier of a synonym object.',
      examples: ['synonymID'],
    }),
    type: SynonymTypeSchema,
    synonyms: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Words or phrases considered equivalent.',
        examples: [['vehicle', 'auto']],
      }),
    ),
    input: Type.Optional(
      Type.String({
        description:
          'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
        examples: ['car'],
      }),
    ),
    word: Type.Optional(
      Type.String({
        description:
          'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
        examples: ['car'],
      }),
    ),
    corrections: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Words to be matched in records.',
        examples: [['vehicle', 'auto']],
      }),
    ),
    placeholder: Type.Optional(
      Type.String({
        description:
          '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
        examples: ['<Street>'],
      }),
    ),
    replacements: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
        examples: [['street', 'st']],
      }),
    ),
  },
  { ref: 'synonymHit', additionalProperties: false, description: 'Synonym object.' },
)

export type SynonymHit = Static<typeof SynonymHitSchema>

export const IdSchema = Type.String({
  ref: 'id',
  description: 'Unique identifier of a synonym object.',
  examples: ['12'],
})

export type Id = Static<typeof IdSchema>

export const SynonymHitsSchema = Type.Array(SynonymHitSchema, {
  ref: 'synonymHits',
  description: 'Matching synonyms.',
})

export type SynonymHits = Static<typeof SynonymHitsSchema>

export const SearchSynonymsResponseSchema = Type.Object(
  { hits: SynonymHitsSchema, nbHits: NbHitsSchema },
  { ref: 'searchSynonymsResponse' },
)

export type SearchSynonymsResponse = Static<typeof SearchSynonymsResponseSchema>

export const KeyStringSchema = Type.String({
  ref: 'keyString',
  description: 'API key.',
  examples: ['13ad45b4d0a2f6ea65ecbddf6aa260f2'],
})

export type KeyString = Static<typeof KeyStringSchema>

export const CreatedAtTimestampSchema = Type.Integer({
  ref: 'createdAtTimestamp',
  description: 'Timestamp when the object was created, in milliseconds since the Unix epoch.',
  examples: [1656345570000],
})

export type CreatedAtTimestamp = Static<typeof CreatedAtTimestampSchema>

export const BaseGetApiKeyResponseSchema = Type.Object(
  { value: KeyStringSchema, createdAt: CreatedAtTimestampSchema },
  { ref: 'baseGetApiKeyResponse', additionalProperties: false },
)

export type BaseGetApiKeyResponse = Static<typeof BaseGetApiKeyResponseSchema>

export const AclSchema = Type.Union(
  [
    Type.Literal('addObject'),
    Type.Literal('analytics'),
    Type.Literal('browse'),
    Type.Literal('deleteObject'),
    Type.Literal('deleteIndex'),
    Type.Literal('editSettings'),
    Type.Literal('inference'),
    Type.Literal('listIndexes'),
    Type.Literal('logs'),
    Type.Literal('personalization'),
    Type.Literal('recommendation'),
    Type.Literal('search'),
    Type.Literal('seeUnretrievableAttributes'),
    Type.Literal('settings'),
    Type.Literal('usage'),
    Type.Literal('nluWriteProject'),
    Type.Literal('nluReadProject'),
    Type.Literal('nluWriteEntity'),
    Type.Literal('nluReadEntity'),
    Type.Literal('nluWriteIntent'),
    Type.Literal('nluReadIntent'),
    Type.Literal('nluPrediction'),
    Type.Literal('nluReadAnswers'),
  ],
  { ref: 'acl', description: 'Access control list permissions.' },
)

export type Acl = Static<typeof AclSchema>

export const ApiKeySchema = Type.Object(
  {
    acl: Type.Optional(
      Type.Array(AclSchema, {
        description:
          "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
        examples: [['search', 'addObject']],
        default: [],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of an API key to help you identify this API key.',
        examples: ['Used for indexing by the CLI'],
        default: '',
      }),
    ),
    indexes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        examples: [['dev_*', 'prod_en_products']],
        default: [],
      }),
    ),
    maxHitsPerQuery: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
        default: 0,
      }),
    ),
    maxQueriesPerIPPerHour: Type.Optional(
      Type.Integer({
        description:
          "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
        default: 0,
      }),
    ),
    queryParameters: Type.Optional(
      Type.String({
        description:
          'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
        examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
        default: '',
      }),
    ),
    referers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
        examples: [['*algolia.com*']],
        default: [],
      }),
    ),
    validity: Type.Optional(
      Type.Integer({
        description:
          "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
        examples: [86400],
        default: 0,
      }),
    ),
  },
  { ref: 'apiKey', additionalProperties: false, description: 'API key object.' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const GetApiKeyResponseSchema = Type.Intersect([BaseGetApiKeyResponseSchema, ApiKeySchema], {
  ref: 'getApiKeyResponse',
})

export type GetApiKeyResponse = Static<typeof GetApiKeyResponseSchema>

export const AddApiKeyResponseSchema = Type.Object(
  { key: KeyStringSchema, createdAt: CreatedAtSchema },
  { ref: 'addApiKeyResponse', additionalProperties: false },
)

export type AddApiKeyResponse = Static<typeof AddApiKeyResponseSchema>

export const RuleIDSchema = Type.String({
  ref: 'ruleID',
  description: 'Unique identifier of a rule object.',
})

export type RuleID = Static<typeof RuleIDSchema>

export const AnchoringSchema = Type.Union(
  [
    Type.Literal('is'),
    Type.Literal('startsWith'),
    Type.Literal('endsWith'),
    Type.Literal('contains'),
  ],
  {
    ref: 'anchoring',
    description:
      'Which part of the search query the pattern should match:\n\n- `startsWith`. The pattern must match the beginning of the query.\n- `endsWith`. The pattern must match the end of the query.\n- `is`. The pattern must match the query exactly.\n- `contains`. The pattern must match anywhere in the query.\n\nEmpty queries are only allowed as patterns with `anchoring: is`.\n',
  },
)

export type Anchoring = Static<typeof AnchoringSchema>

export const ContextSchema = Type.String({
  ref: 'context',
  pattern: '[A-Za-z0-9_-]+',
  description:
    'An additional restriction that only triggers the rule, when the search has the same value as `ruleContexts` parameter.\nFor example, if `context: mobile`, the rule is only triggered when the search request has a matching `ruleContexts: mobile`.\nA rule context must only contain alphanumeric characters.\n',
  examples: ['mobile'],
})

export type Context = Static<typeof ContextSchema>

export const ConditionSchema = Type.Object(
  {
    pattern: Type.Optional(
      Type.String({
        description:
          'Query pattern that triggers the rule.\n\nYou can use either a literal string, or a special pattern `{facet:ATTRIBUTE}`, where `ATTRIBUTE` is a facet name.\nThe rule is triggered if the query matches the literal string or a value of the specified facet.\nFor example, with `pattern: {facet:genre}`, the rule is triggered when users search for a genre, such as "comedy".\n',
        examples: ['{facet:genre}'],
      }),
    ),
    anchoring: Type.Optional(AnchoringSchema),
    alternatives: Type.Optional(
      Type.Boolean({
        description: 'Whether the pattern should match plurals, synonyms, and typos.',
        default: false,
      }),
    ),
    context: Type.Optional(ContextSchema),
    filters: Type.Optional(
      Type.String({
        description:
          "Filters that trigger the rule.\n\nYou can add filters using the syntax `facet:value` so that the rule is triggered, when the specific filter is selected.\nYou can use `filters` on its own or combine it with the `pattern` parameter.\nYou can't combine multiple filters with `OR` and you can't use numeric filters.\n",
        examples: ['genre:comedy'],
      }),
    ),
  },
  { ref: 'condition', additionalProperties: false },
)

export type Condition = Static<typeof ConditionSchema>

export const EditTypeSchema = Type.Union([Type.Literal('remove'), Type.Literal('replace')], {
  ref: 'editType',
  description: 'Type of edit.',
})

export type EditType = Static<typeof EditTypeSchema>

export const EditSchema = Type.Object(
  {
    type: Type.Optional(EditTypeSchema),
    delete: Type.Optional(
      Type.String({ description: 'Text or patterns to remove from the query string.' }),
    ),
    insert: Type.Optional(
      Type.String({
        description: 'Text to be added in place of the deleted text inside the query string.',
      }),
    ),
  },
  { ref: 'edit', additionalProperties: false },
)

export type Edit = Static<typeof EditSchema>

export const ConsequenceQueryObjectSchema = Type.Object(
  {
    remove: Type.Optional(
      Type.Array(Type.String(), { description: 'Words to remove from the search query.' }),
    ),
    edits: Type.Optional(
      Type.Array(EditSchema, { description: 'Changes to make to the search query.' }),
    ),
  },
  { ref: 'consequenceQueryObject', additionalProperties: false },
)

export type ConsequenceQueryObject = Static<typeof ConsequenceQueryObjectSchema>

export const ConsequenceQuerySchema = Type.Union([ConsequenceQueryObjectSchema, Type.String()], {
  ref: 'consequenceQuery',
  description:
    'Replace or edit the search query.\n\nIf `consequenceQuery` is a string, the entire search query is replaced with that string.\nIf `consequenceQuery` is an object, it describes incremental edits made to the query.\n',
})

export type ConsequenceQuery = Static<typeof ConsequenceQuerySchema>

export const AutomaticFacetFilterSchema = Type.Object(
  {
    facet: Type.String({
      description:
        'Facet name to be applied as filter.\nThe name must match placeholders in the `pattern` parameter.\nFor example, with `pattern: {facet:genre}`, `automaticFacetFilters` must be `genre`.\n',
    }),
    score: Type.Optional(
      Type.Integer({
        description: 'Filter scores to give different weights to individual filters.',
        default: 1,
      }),
    ),
    disjunctive: Type.Optional(
      Type.Boolean({
        description:
          'Whether the filter is disjunctive or conjunctive.\n\nIf true the filter has multiple matches, multiple occurrences are combined with the logical `OR` operation.\nIf false, multiple occurrences are combined with the logical `AND` operation.\n',
        default: false,
      }),
    ),
  },
  {
    ref: 'automaticFacetFilter',
    additionalProperties: false,
    description: 'Filter or optional filter to be applied to the search.',
  },
)

export type AutomaticFacetFilter = Static<typeof AutomaticFacetFilterSchema>

export const AutomaticFacetFiltersSchema = Type.Union(
  [Type.Array(AutomaticFacetFilterSchema), Type.Array(Type.String())],
  {
    ref: 'automaticFacetFilters',
    description:
      'Filter to be applied to the search.\n\nYou can use this to respond to search queries that match a facet value.\nFor example, if users search for "comedy", which matches a facet value of the "genre" facet,\nyou can filter the results to show the top-ranked comedy movies.\n',
  },
)

export type AutomaticFacetFilters = Static<typeof AutomaticFacetFiltersSchema>

export const ParamsSchema = Type.Object(
  {
    query: Type.Optional(ConsequenceQuerySchema),
    automaticFacetFilters: Type.Optional(AutomaticFacetFiltersSchema),
    automaticOptionalFacetFilters: Type.Optional(AutomaticFacetFiltersSchema),
    renderingContent: Type.Optional(RenderingContentSchema),
  },
  {
    ref: 'params',
    additionalProperties: false,
    description:
      'Parameters to apply to this search.\n\nYou can use all search parameters, plus special `automaticFacetFilters`, `automaticOptionalFacetFilters`, and `query`.\n',
  },
)

export type Params = Static<typeof ParamsSchema>

export const ConsequenceParamsSchema = Type.Intersect(
  [
    BaseSearchParamsWithoutQuerySchema,
    IndexSettingsAsSearchParamsSchema,
    ParamsSchema,
    SearchParamsAllowReRankingSchema,
  ],
  { ref: 'consequenceParams' },
)

export type ConsequenceParams = Static<typeof ConsequenceParamsSchema>

export const PromotePositionSchema = Type.Integer({
  ref: 'promotePosition',
  description: 'Position in the search results where you want to show the promoted records.',
  examples: [0],
})

export type PromotePosition = Static<typeof PromotePositionSchema>

export const PromoteObjectIDsSchema = Type.Object(
  {
    objectIDs: Type.Array(ObjectIDSchema, {
      maxItems: 100,
      description:
        'Object IDs of the records you want to promote.\n\nThe records are placed as a group at the `position`.\nFor example, if you want to promote four records to position `0`,\nthey will be the first four search results.\n',
    }),
    position: PromotePositionSchema,
  },
  { ref: 'promoteObjectIDs', additionalProperties: false, description: 'Records to promote.' },
)

export type PromoteObjectIDs = Static<typeof PromoteObjectIDsSchema>

export const PromoteObjectIDSchema = Type.Object(
  { objectID: ObjectIDSchema, position: PromotePositionSchema },
  { ref: 'promoteObjectID', additionalProperties: false, description: 'Record to promote.' },
)

export type PromoteObjectID = Static<typeof PromoteObjectIDSchema>

export const PromoteSchema = Type.Union([PromoteObjectIDsSchema, PromoteObjectIDSchema], {
  ref: 'promote',
})

export type Promote = Static<typeof PromoteSchema>

export const ConsequenceSchema = Type.Object(
  {
    params: Type.Optional(ConsequenceParamsSchema),
    promote: Type.Optional(
      Type.Array(PromoteSchema, {
        maxItems: 300,
        description:
          'Records you want to pin to a specific position in the search results.\n\nYou can promote up to 300 records, either individually, or as groups of up to 100 records each.\n',
      }),
    ),
    filterPromotes: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether promoted records must also match active filters for the consequence to apply.\n\nThis ensures user-applied filters take priority and irrelevant matches aren\'t shown.\nFor example, if you promote a record with `color: red` but the user filters for `color: blue`,\nthe "red" record won\'t be shown.\n\n> In the Algolia dashboard, when you use the **Pin an item** consequence, `filterPromotes` appears as the checkbox: **Pinned items must match active filters to be displayed.** For examples, see [Promote results with rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits/#promote-results-matching-active-filters).\n',
        default: false,
      }),
    ),
    hide: Type.Optional(
      Type.Array(
        Type.Object(
          { objectID: ObjectIDSchema },
          { additionalProperties: false, description: 'Object ID of the record to hide.' },
        ),
        { maxItems: 50, description: 'Records you want to hide from the search results.' },
      ),
    ),
    redirect: Type.Optional(
      Type.Object(
        {
          indexName: Type.String({
            description: 'Name of the virtual replica index to redirect searches to.',
          }),
        },
        {
          additionalProperties: false,
          description:
            'Redirect to a virtual replica index.\n\nThis consequence is only valid for rules with `scope: redirect`.\n',
        },
      ),
    ),
    userData: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "A JSON object with custom data that will be appended to the `userData` array in the response.\nThis object isn't interpreted by the API and is limited to 1&nbsp;kB of minified JSON.\n",
          examples: [{ settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' }],
        },
      ),
    ),
  },
  {
    ref: 'consequence',
    additionalProperties: false,
    description:
      'Effect of the rule.\n\nFor more information, see [Consequences](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#consequences).\n',
  },
)

export type Consequence = Static<typeof ConsequenceSchema>

export const TimeRangeSchema = Type.Object(
  {
    from: Type.Optional(
      Type.Integer({
        description:
          'Timestamp when the rule should start to be active, measured in seconds since the Unix epoch.',
      }),
    ),
    until: Type.Optional(
      Type.Integer({
        description:
          'Timestamp when the rule should stop to be active, measured in seconds since the Unix epoch.',
      }),
    ),
  },
  { ref: 'timeRange', additionalProperties: false },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const RuleSchema = Type.Object(
  {
    objectID: RuleIDSchema,
    conditions: Type.Optional(
      Type.Array(ConditionSchema, {
        minItems: 0,
        maxItems: 25,
        description:
          "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
      }),
    ),
    consequence: ConsequenceSchema,
    description: Type.Optional(
      Type.String({
        description:
          "Description of the rule's purpose to help you distinguish between different rules.",
        examples: ['Display a promotional banner'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the rule is active.', default: true }),
    ),
    validity: Type.Optional(
      Type.Array(TimeRangeSchema, { description: 'Time periods when the rule is active.' }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    scope: Type.Optional(Type.String()),
    condition: Type.Optional(ConditionSchema),
  },
  { ref: 'rule', additionalProperties: false, description: 'Rule object.' },
)

export type Rule = Static<typeof RuleSchema>

export const ParametersQuerySchema = Type.Optional(
  Type.String({ ref: 'parameters_query', description: 'Search query for rules.', default: '' }),
)

export type ParametersQuery = Static<typeof ParametersQuerySchema>

export const ParametersPageSchema = Type.Integer({
  ref: 'parameters_page',
  minimum: 0,
  description:
    'Requested page of the API response.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
})

export type ParametersPage = Static<typeof ParametersPageSchema>

export const ParametersHitsPerPageSchema = Type.Optional(
  Type.Integer({
    ref: 'parameters_hitsPerPage',
    minimum: 1,
    maximum: 1000,
    description:
      'Maximum number of hits per page.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
    default: 20,
  }),
)

export type ParametersHitsPerPage = Static<typeof ParametersHitsPerPageSchema>

export const DictionaryTypeSchema = Type.Union(
  [Type.Literal('plurals'), Type.Literal('stopwords'), Type.Literal('compounds')],
  { ref: 'dictionaryType' },
)

export type DictionaryType = Static<typeof DictionaryTypeSchema>

export const DictionaryActionSchema = Type.Union(
  [Type.Literal('addEntry'), Type.Literal('deleteEntry')],
  { ref: 'dictionaryAction', description: 'Actions to perform.' },
)

export type DictionaryAction = Static<typeof DictionaryActionSchema>

export const DictionaryEntryStateSchema = Type.Optional(
  Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
    ref: 'dictionaryEntryState',
    description: 'Whether a dictionary entry is active.',
    default: 'enabled',
  }),
)

export type DictionaryEntryState = Static<typeof DictionaryEntryStateSchema>

export const DictionaryEntryTypeSchema = Type.Union(
  [Type.Literal('custom'), Type.Literal('standard')],
  {
    ref: 'dictionaryEntryType',
    description:
      'Whether a dictionary entry is provided by Algolia (standard), or has been added by you (custom).',
  },
)

export type DictionaryEntryType = Static<typeof DictionaryEntryTypeSchema>

export const DictionaryEntrySchema = Type.Object(
  {
    objectID: Type.String({
      description: 'Unique identifier for the dictionary entry.',
      examples: ['828afd405e1f4fe950b6b98c2c43c032'],
    }),
    language: Type.Optional(SupportedLanguageSchema),
    word: Type.Optional(
      Type.String({
        description: 'Matching dictionary word for `stopwords` and `compounds` dictionaries.',
        examples: ['the'],
      }),
    ),
    words: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Matching words in the `plurals` dictionary including declensions.',
        examples: [['cheval', 'cheveaux']],
      }),
    ),
    decomposition: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Invividual components of a compound word in the `compounds` dictionary.',
        examples: [['kopf', 'schmerz', 'tablette']],
      }),
    ),
    state: Type.Optional(DictionaryEntryStateSchema),
    type: Type.Optional(DictionaryEntryTypeSchema),
  },
  { ref: 'dictionaryEntry', description: 'Dictionary entry.' },
)

export type DictionaryEntry = Static<typeof DictionaryEntrySchema>

export const SearchDictionaryEntriesResponseSchema = Type.Object(
  {
    hits: Type.Array(DictionaryEntrySchema, {
      description: 'Dictionary entries matching the search criteria.',
    }),
    page: ParametersPageSchema,
    nbHits: NbHitsSchema,
    nbPages: NbPagesSchema,
  },
  { ref: 'searchDictionaryEntriesResponse', additionalProperties: false },
)

export type SearchDictionaryEntriesResponse = Static<typeof SearchDictionaryEntriesResponseSchema>

export const StandardEntrySchema = Type.Union(
  [
    Type.Record(Type.String(), Type.Boolean(), {
      description: 'Key-value pair of a language ISO code and a boolean value.',
      examples: [{ fr: false }],
    }),
    Type.Null(),
  ],
  { ref: 'standardEntry' },
)

export type StandardEntry = Static<typeof StandardEntrySchema>

export const StandardEntriesSchema = Type.Object(
  {
    plurals: Type.Optional(StandardEntrySchema),
    stopwords: Type.Optional(StandardEntrySchema),
    compounds: Type.Optional(StandardEntrySchema),
  },
  {
    ref: 'standardEntries',
    additionalProperties: false,
    description:
      'Turn off the built-in Algolia stop words for specific languages.\nOnly `stopwords` is supported.\nThe keys of the `stopwords` object are [language ISO codes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages) of languages with a built-in stop-word dictionary.\n',
  },
)

export type StandardEntries = Static<typeof StandardEntriesSchema>

export const DictionaryLanguageSchema = Type.Union(
  [
    Type.Object(
      {
        nbCustomEntries: Type.Optional(
          Type.Integer({ description: 'Number of custom dictionary entries.' }),
        ),
      },
      {
        additionalProperties: false,
        description:
          "Dictionary type. If `null`, this dictionary type isn't supported for the language.",
      },
    ),
    Type.Null(),
  ],
  { ref: 'dictionaryLanguage' },
)

export type DictionaryLanguage = Static<typeof DictionaryLanguageSchema>

export const LanguagesSchema = Type.Object(
  {
    plurals: DictionaryLanguageSchema,
    stopwords: DictionaryLanguageSchema,
    compounds: DictionaryLanguageSchema,
  },
  { ref: 'languages', additionalProperties: false, description: 'Dictionary language.' },
)

export type Languages = Static<typeof LanguagesSchema>

export const UserIDSchema = Type.String({
  ref: 'userID',
  pattern: '^[a-zA-Z0-9 \\-*.]+$',
  description: 'Unique identifier of the user who makes the search request.',
  examples: ['user1'],
})

export type UserID = Static<typeof UserIDSchema>

export const UserIdSchema = Type.Object(
  {
    userID: UserIDSchema,
    clusterName: Type.String({
      description: 'Cluster to which the user is assigned.',
      examples: ['c1-test'],
    }),
    nbRecords: Type.Integer({
      description: 'Number of records belonging to the user.',
      examples: [42],
    }),
    dataSize: Type.Integer({ description: 'Data size used by the user.', examples: [0] }),
  },
  { ref: 'userId', description: 'Unique user ID.' },
)

export type UserId = Static<typeof UserIdSchema>

export const ClusterNameSchema = Type.String({
  ref: 'clusterName',
  description: 'Cluster name.',
  examples: ['c11-test'],
})

export type ClusterName = Static<typeof ClusterNameSchema>

export const NbRecordsSchema = Type.Integer({
  ref: 'nbRecords',
  description: 'Number of records in the cluster.',
  examples: [3],
})

export type NbRecords = Static<typeof NbRecordsSchema>

export const DataSizeSchema = Type.Integer({
  ref: 'dataSize',
  description: 'Data size taken by all the users assigned to the cluster.',
  examples: [481],
})

export type DataSize = Static<typeof DataSizeSchema>

export const SourceSchema = Type.Object(
  {
    source: Type.String({
      description: 'IP address range of the source.',
      examples: ['10.0.0.1/32'],
    }),
    description: Type.Optional(
      Type.String({ description: 'Source description.', examples: ['Server subnet'] }),
    ),
  },
  { ref: 'source', description: 'Source.' },
)

export type Source = Static<typeof SourceSchema>

export const SourcesSchema = Type.Array(SourceSchema, { ref: 'sources', description: 'Sources.' })

export type Sources = Static<typeof SourcesSchema>

export const LogTypeSchema = Type.Optional(
  Type.Union(
    [Type.Literal('all'), Type.Literal('query'), Type.Literal('build'), Type.Literal('error')],
    { ref: 'logType', default: 'all' },
  ),
)

export type LogType = Static<typeof LogTypeSchema>

export const TaskStatusSchema = Type.Union(
  [Type.Literal('published'), Type.Literal('notPublished')],
  {
    ref: 'taskStatus',
    description: 'Task status, `published` if the task is completed, `notPublished` otherwise.',
  },
)

export type TaskStatus = Static<typeof TaskStatusSchema>

export const GetTaskResponseSchema = Type.Object(
  {
    status: TaskStatusSchema,
    pendingTask: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the index has pending tasks. This value is deprecated and always `false`. Don't use it.",
        deprecated: true,
        default: false,
      }),
    ),
  },
  { ref: 'GetTaskResponse', additionalProperties: false },
)

export type GetTaskResponse = Static<typeof GetTaskResponseSchema>

export const OperationTypeSchema = Type.Union([Type.Literal('move'), Type.Literal('copy')], {
  ref: 'operationType',
  description: 'Operation to perform on the index.',
  examples: ['copy'],
})

export type OperationType = Static<typeof OperationTypeSchema>

export const ScopeTypeSchema = Type.Union(
  [Type.Literal('settings'), Type.Literal('synonyms'), Type.Literal('rules')],
  { ref: 'scopeType' },
)

export type ScopeType = Static<typeof ScopeTypeSchema>

export const FetchedIndexAbTestTargetSchema = Type.Object(
  {
    indexName: Type.String({
      description: 'Index name to match. Use `*` to target the entire application.',
      examples: ['movies'],
    }),
  },
  {
    ref: 'fetchedIndexAbTestTarget',
    description: 'A/B test target criteria. Only present for v2 and later tests.',
  },
)

export type FetchedIndexAbTestTarget = Static<typeof FetchedIndexAbTestTargetSchema>

export const FetchedIndexAbTestVariantSchema = Type.Object(
  {
    indexName: Type.Optional(
      Type.String({
        description:
          'Index name of the variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
        examples: ['movies'],
      }),
    ),
    percentage: Type.Integer({
      description: 'Percentage of search traffic routed to this variant.',
      examples: [50],
    }),
    customSearchParameters: Type.Optional(
      Type.String({
        description:
          'URL-encoded custom search parameters applied to this variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
      }),
    ),
    payload: Type.Optional(
      Type.Any({
        description:
          "Type-specific configuration. Only present for v2 and later tests. Shape depends on the parent A/B test's `type`.",
      }),
    ),
  },
  { ref: 'fetchedIndexAbTestVariant', description: 'A/B test variant for an index.' },
)

export type FetchedIndexAbTestVariant = Static<typeof FetchedIndexAbTestVariantSchema>

export const FetchedIndexAbTestSchema = Type.Object(
  {
    id: Type.Integer({ description: 'A/B test ID.', examples: [12345] }),
    version: Type.Optional(
      Type.Integer({
        description: 'A/B test schema version. Only present for v2 and later tests.',
        examples: [2],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A/B test type. Only present for v2 and later tests. Currently always `index-configuration`.',
        examples: ['index-configuration'],
      }),
    ),
    target: Type.Optional(FetchedIndexAbTestTargetSchema),
    variants: Type.Array(FetchedIndexAbTestVariantSchema, { description: 'A/B test variants.' }),
  },
  {
    ref: 'fetchedIndexAbTest',
    description: 'A/B test metadata. Only present if the index is part of an active A/B test.',
  },
)

export type FetchedIndexAbTest = Static<typeof FetchedIndexAbTestSchema>

export const FetchedIndexSchema = Type.Object(
  {
    name: Type.String({ description: 'Index name.', examples: ['movies'] }),
    createdAt: Type.String({
      description: 'Index creation date. An empty string means that the index has no records.',
      examples: ['2022-09-19T16:36:44.471Z'],
    }),
    updatedAt: UpdatedAtSchema,
    entries: Type.Integer({
      description: 'Number of records contained in the index.',
      examples: [100],
    }),
    dataSize: Type.Integer({
      description: 'Number of bytes of the index in minified format.',
      examples: [48450],
    }),
    fileSize: Type.Integer({
      description: 'Number of bytes of the index binary file.',
      examples: [112927],
    }),
    lastBuildTimeS: Type.Integer({ description: 'Last build time.', examples: [3] }),
    numberOfPendingTasks: Type.Optional(
      Type.Integer({
        description:
          'Number of pending indexing operations. This value is deprecated and should not be used.',
        default: 0,
      }),
    ),
    pendingTask: Type.Optional(
      Type.Boolean({
        description:
          'A boolean which says whether the index has pending tasks. This value is deprecated and should not be used.',
        default: false,
      }),
    ),
    primary: Type.Optional(
      Type.String({
        description:
          'Only present if the index is a replica. Contains the name of the related primary index.',
        examples: ['T02'],
      }),
    ),
    replicas: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only present if the index is a primary index with replicas. Contains the names of all linked replicas.',
        examples: [['T02_push', 'T2replica']],
      }),
    ),
    virtual: Type.Optional(
      Type.Boolean({
        description:
          'Only present if the index is a [virtual replica](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-an-index-alphabetically/#virtual-replicas).',
      }),
    ),
    abTest: Type.Optional(FetchedIndexAbTestSchema),
    sourceABTest: Type.Optional(
      Type.String({
        description:
          'Name of the index that owns the A/B test configuration. Only present when this index participates in an A/B test configured on another index.',
        examples: ['movies_dev_a'],
      }),
    ),
  },
  { ref: 'fetchedIndex', additionalProperties: false },
)

export type FetchedIndex = Static<typeof FetchedIndexSchema>

export const ListIndicesResponseSchema = Type.Object(
  {
    items: Type.Array(FetchedIndexSchema, {
      description: 'All indices in your Algolia application.',
    }),
    nbPages: Type.Optional(Type.Integer({ description: 'Number of pages.', examples: [100] })),
  },
  { ref: 'listIndicesResponse', additionalProperties: false },
)

export type ListIndicesResponse = Static<typeof ListIndicesResponseSchema>

export const ApiKeyOperationSchema = Type.Union(
  [Type.Literal('add'), Type.Literal('delete'), Type.Literal('update')],
  { ref: 'apiKeyOperation' },
)

export type ApiKeyOperation = Static<typeof ApiKeyOperationSchema>

export const SecuredApiKeyRestrictionsSchema = Type.Object(
  {
    searchParams: Type.Optional(SearchParamsObjectSchema),
    filters: Type.Optional(
      Type.String({
        description:
          'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
      }),
    ),
    validUntil: Type.Optional(
      Type.Integer({
        description:
          'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
      }),
    ),
    restrictIndices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
      }),
    ),
    restrictSources: Type.Optional(
      Type.String({
        description:
          'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
        examples: ['192.168.1.0/24'],
      }),
    ),
    userToken: Type.Optional(
      Type.String({
        description:
          'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
      }),
    ),
  },
  { ref: 'securedApiKeyRestrictions', additionalProperties: false },
)

export type SecuredApiKeyRestrictions = Static<typeof SecuredApiKeyRestrictionsSchema>

export const ReplaceAllObjectsResponseSchema = Type.Object(
  {
    copyOperationResponse: UpdatedAtResponseSchema,
    batchResponses: Type.Array(BatchResponseSchema, {
      description: 'The response of the `batch` request(s).',
    }),
    moveOperationResponse: UpdatedAtResponseSchema,
  },
  { ref: 'replaceAllObjectsResponse', additionalProperties: false },
)

export type ReplaceAllObjectsResponse = Static<typeof ReplaceAllObjectsResponseSchema>

export const RunIDSchema = Type.String({
  ref: 'RunID',
  description: 'Universally unique identifier (UUID) of a task run.',
  examples: ['6c02aeb1-775e-418e-870b-1faccd4b2c0f'],
})

export type RunID = Static<typeof RunIDSchema>

export const EventIDSchema = Type.String({
  ref: 'EventID',
  description: 'Universally unique identifier (UUID) of an event.',
  examples: ['6c02aeb1-775e-418e-870b-1faccd4b2c0f'],
})

export type EventID = Static<typeof EventIDSchema>

export const EventStatusSchema = Type.Union(
  [
    Type.Union([
      Type.Literal('created'),
      Type.Literal('started'),
      Type.Literal('retried'),
      Type.Literal('failed'),
      Type.Literal('succeeded'),
      Type.Literal('critical'),
    ]),
    Type.Null(),
  ],
  { ref: 'EventStatus' },
)

export type EventStatus = Static<typeof EventStatusSchema>

export const EventTypeSchema = Type.Union(
  [Type.Literal('fetch'), Type.Literal('record'), Type.Literal('log'), Type.Literal('transform')],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const PublishedAtSchema = Type.String({
  ref: 'PublishedAt',
  description: 'Date and time when the resource was published, in RFC 3339 format.',
})

export type PublishedAt = Static<typeof PublishedAtSchema>

export const EventSchema = Type.Object(
  {
    eventID: EventIDSchema,
    runID: RunIDSchema,
    status: EventStatusSchema,
    type: EventTypeSchema,
    batchSize: Type.Integer({
      minimum: 0,
      multipleOf: 1,
      description: 'The extracted record batch size.',
      examples: [10],
    }),
    data: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    publishedAt: PublishedAtSchema,
  },
  {
    ref: 'Event',
    additionalProperties: false,
    description: 'An event describe a step of the task execution flow.',
  },
)

export type Event = Static<typeof EventSchema>

export const CreatedAt2Schema = Type.String({
  ref: 'CreatedAt',
  description: 'Date and time when the resource was created, in RFC 3339 format.',
})

export type CreatedAt2 = Static<typeof CreatedAt2Schema>

export const WatchResponseSchema = Type.Object(
  {
    runID: RunIDSchema,
    eventID: Type.Optional(EventIDSchema),
    data: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'This field is always null when used with the Push endpoint.\nWhen used for a source discover or source validate run, it will include the sampled data of the source.\n',
      }),
    ),
    events: Type.Optional(
      Type.Array(EventSchema, {
        description: 'in case of error, observability events will be added to the response.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'a message describing the outcome of the operation that has been ran (push, discover or validate) run.',
      }),
    ),
    createdAt: Type.Optional(CreatedAt2Schema),
  },
  { ref: 'WatchResponse', additionalProperties: false },
)

export type WatchResponse = Static<typeof WatchResponseSchema>

export const ReplaceAllObjectsWithTransformationResponseSchema = Type.Object(
  {
    copyOperationResponse: UpdatedAtResponseSchema,
    watchResponses: Type.Array(WatchResponseSchema, {
      description: 'The response of the `push` request(s).',
    }),
    moveOperationResponse: UpdatedAtResponseSchema,
  },
  { ref: 'replaceAllObjectsWithTransformationResponse', additionalProperties: false },
)

export type ReplaceAllObjectsWithTransformationResponse = Static<
  typeof ReplaceAllObjectsWithTransformationResponseSchema
>

export const PathInPathParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['/keys'] })),
)
export const ParametersParamsSchema = resolver(toStandardSchemaV1(Type.Any()))
export const IndexNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['ALGOLIA_INDEX_NAME'] })),
)
export const ObjectIDParamsSchema = resolver(toStandardSchemaV1(ObjectIDSchema))
export const GetVersionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ForwardToReplicasParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ParametersObjectIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['synonymID'] })),
)
export const ReplaceExistingSynonymsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const KeyStringParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['ALGOLIA_API_KEY'] })),
)
export const ObjectIDRuleParamsSchema = resolver(toStandardSchemaV1(RuleIDSchema))
export const ClearExistingRulesParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const DictionaryNameParamsSchema = resolver(toStandardSchemaV1(DictionaryTypeSchema))
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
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
          Type.Null(),
        ],
        { default: null },
      ),
    ),
  ),
)
export const HitsPerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const UserIDInHeaderParamsSchema = resolver(toStandardSchemaV1(UserIDSchema))
export const UserIDInPathParamsSchema = resolver(toStandardSchemaV1(UserIDSchema))

export const CorrelationIDHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorBaseSchema)) } },
}
export const FeatureNotEnabledResponse = {
  description: 'This feature is not enabled on your Algolia account.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorBaseSchema)) } },
}
export const MethodNotAllowedResponse = {
  description: 'Method not allowed with this API key.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorBaseSchema)) } },
}
export const IndexNotFoundResponse = {
  description: 'Index not found.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorBaseSchema)) } },
}
export const DeletedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { taskID: TaskIDSchema, deletedAt: DeletedAtSchema },
            {
              additionalProperties: false,
              description: 'Response, taskID, and deletion timestamp.',
            },
          ),
        ),
      ),
    },
  },
}
export const UpdatedAtWithObjectIdResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              taskID: Type.Optional(TaskIDSchema),
              updatedAt: Type.Optional(UpdatedAtSchema),
              objectID: Type.Optional(ObjectIDSchema),
            },
            {
              additionalProperties: false,
              description: 'Response, taskID, unique object identifier, and an update timestamp.',
            },
          ),
        ),
      ),
    },
  },
}
export const UpdatedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdatedAtResponseSchema)) },
  },
}
export const CreatedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { createdAt: CreatedAtSchema },
            { additionalProperties: false, description: 'Response and creation timestamp.' },
          ),
        ),
      ),
    },
  },
}
export const IndexInSameAppResponse = {
  description: 'Indices are in the same application. Use operationIndex instead.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorBaseSchema)) } },
}
export const IndexAlreadyExistsResponse = {
  description: 'Destination index already exists.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorBaseSchema)) } },
}
