import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BuiltInOperationTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Increment',
      'Decrement',
      'Add',
      'Remove',
      'AddUnique',
      'IncrementFrom',
      'IncrementSet',
    ]),
    v.description('How to change the attribute.'),
  ),
  v.metadata({ ref: 'builtInOperationType' }),
)

export type BuiltInOperationType = v.InferOutput<typeof BuiltInOperationTypeSchema>

export const BuiltInOperationValueSchema = v.pipe(
  v.union([
    v.pipe(
      v.string(),
      v.description(
        'A string to append or remove for the `Add`, `Remove`, and `AddUnique` operations.',
      ),
    ),
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('A number to add, remove, or append, depending on the operation.'),
    ),
  ]),
  v.metadata({ ref: 'builtInOperationValue' }),
)

export type BuiltInOperationValue = v.InferOutput<typeof BuiltInOperationValueSchema>

export const BuiltInOperationSchema = v.pipe(
  v.pipe(
    v.strictObject({ _operation: BuiltInOperationTypeSchema, value: BuiltInOperationValueSchema }),
    v.description('Update to perform on the attribute.'),
  ),
  v.metadata({ ref: 'builtInOperation' }),
)

export type BuiltInOperation = v.InferOutput<typeof BuiltInOperationSchema>

export const AttributeToUpdateSchema = v.pipe(
  v.pipe(v.union([v.string(), BuiltInOperationSchema]), v.metadata({ deprecated: true })),
  v.metadata({ ref: 'attributeToUpdate' }),
)

export type AttributeToUpdate = v.InferOutput<typeof AttributeToUpdateSchema>

export const ErrorBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Invalid Application-Id or API-Key'] }),
        ),
      }),
    ),
    v.description('Error.'),
  ),
  v.metadata({ ref: 'ErrorBase' }),
)

export type ErrorBase = v.InferOutput<typeof ErrorBaseSchema>

export const ParamsAsStringSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description('Search parameters as a URL-encoded query string.'),
    v.metadata({ examples: ['hitsPerPage=2&getRankingInfo=1'] }),
  ),
  v.metadata({ ref: 'paramsAsString' }),
)

export type ParamsAsString = v.InferOutput<typeof ParamsAsStringSchema>

export const SearchParamsStringSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ params: ParamsAsStringSchema })),
    v.description('Search parameters as query string.'),
  ),
  v.metadata({ ref: 'searchParamsString' }),
)

export type SearchParamsString = v.InferOutput<typeof SearchParamsStringSchema>

export const QuerySchema = v.pipe(
  v.pipe(v.optional(v.string(), ''), v.description('Search query.')),
  v.metadata({ ref: 'query' }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const SearchParamsQuerySchema = v.pipe(
  v.partial(v.strictObject({ query: QuerySchema })),
  v.metadata({ ref: 'searchParamsQuery' }),
)

export type SearchParamsQuery = v.InferOutput<typeof SearchParamsQuerySchema>

export const SimilarQuerySchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'Keywords to be used instead of the search query to conduct a more broader search.\nUsing the `similarQuery` parameter changes other settings\n- `queryType` is set to `prefixNone`.\n- `removeStopWords` is set to true.\n- `words` is set as the first ranking criterion.\n- All remaining words are treated as `optionalWords`.\nSince the `similarQuery` is supposed to do a broad search, they usually return many results.\nCombine it with `filters` to narrow down the list of results.\n',
    ),
    v.metadata({ examples: ['comedy drama crime Macy Buscemi'] }),
  ),
  v.metadata({ ref: 'similarQuery' }),
)

export type SimilarQuery = v.InferOutput<typeof SimilarQuerySchema>

export const FiltersSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      "Filter expression to only include items that match the filter criteria in the response.\n\nYou can use these filter expressions:\n\n- **Numeric filters.** `<facet> <op> <number>`, where `<op>` is one of `<`, `<=`, `=`, `!=`, `>`, `>=`.\n- **Ranges.** `<facet>:<lower> TO <upper>`, where `<lower>` and `<upper>` are the lower and upper limits of the range (inclusive).\n- **Facet filters.** `<facet>:<value>`, where `<facet>` is a facet attribute (case-sensitive) and `<value>` a facet value.\n- **Tag filters.** `_tags:<value>` or just `<value>` (case-sensitive).\n- **Boolean filters.** `<facet>: true | false`.\n\nYou can combine filters with `AND`, `OR`, and `NOT` operators with the following restrictions:\n\n- You can only combine filters of the same type with `OR`.\n  **Not supported:** `facet:value OR num > 3`.\n- You can't use `NOT` with combinations of filters.\n  **Not supported:** `NOT(facet:value OR facet:value)`\n- You can't combine conjunctions (`AND`) with `OR`.\n  **Not supported:** `facet:value OR (facet:value AND facet:value)`\n\nUse quotes if the facet attribute name or facet value contains spaces, keywords (`OR`, `AND`, `NOT`), or quotes.\nIf a facet attribute is an array, the filter matches if it matches at least one element of the array.\n\nFor more information, see [Filters](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering).\n",
    ),
    v.metadata({ examples: ['(category:Book OR category:Ebook) AND _tags:published'] }),
  ),
  v.metadata({ ref: 'filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

type FacetFiltersType = FacetFiltersType[] | string

export const FacetFiltersSchema: v.GenericSchema<FacetFiltersType> = v.pipe(
  v.pipe(
    v.union([v.array(v.lazy(() => FacetFiltersSchema)), v.string()]),
    v.description(
      "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
    ),
    v.metadata({ examples: [[['category:Book', 'category:-Movie'], 'author:John Doe']] }),
  ),
  v.metadata({ ref: 'facetFilters' }),
)

export type FacetFilters = v.InferOutput<typeof FacetFiltersSchema>

type OptionalFiltersType = OptionalFiltersType[] | string

export const OptionalFiltersSchema: v.GenericSchema<OptionalFiltersType> = v.pipe(
  v.pipe(
    v.union([v.array(v.lazy(() => OptionalFiltersSchema)), v.string()]),
    v.description(
      "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
    ),
    v.metadata({ examples: [['category:Book', 'author:John Doe']] }),
  ),
  v.metadata({ ref: 'optionalFilters' }),
)

export type OptionalFilters = v.InferOutput<typeof OptionalFiltersSchema>

type NumericFiltersType = NumericFiltersType[] | string

export const NumericFiltersSchema: v.GenericSchema<NumericFiltersType> = v.pipe(
  v.pipe(
    v.union([v.array(v.lazy(() => NumericFiltersSchema)), v.string()]),
    v.description(
      'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
    ),
    v.metadata({ examples: [[['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000']] }),
  ),
  v.metadata({ ref: 'numericFilters' }),
)

export type NumericFilters = v.InferOutput<typeof NumericFiltersSchema>

type TagFiltersType = TagFiltersType[] | string

export const TagFiltersSchema: v.GenericSchema<TagFiltersType> = v.pipe(
  v.pipe(
    v.union([v.array(v.lazy(() => TagFiltersSchema)), v.string()]),
    v.description(
      "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
    ),
    v.metadata({ examples: [[['Book', 'Movie'], 'SciFi']] }),
  ),
  v.metadata({ ref: 'tagFilters' }),
)

export type TagFilters = v.InferOutput<typeof TagFiltersSchema>

export const SumOrFiltersScoresSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
    ),
  ),
  v.metadata({ ref: 'sumOrFiltersScores' }),
)

export type SumOrFiltersScores = v.InferOutput<typeof SumOrFiltersScoresSchema>

export const RestrictSearchableAttributesSchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
    ),
    v.metadata({ examples: [['title', 'author']] }),
  ),
  v.metadata({ ref: 'restrictSearchableAttributes' }),
)

export type RestrictSearchableAttributes = v.InferOutput<typeof RestrictSearchableAttributesSchema>

export const FacetingAfterDistinctSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
    ),
  ),
  v.metadata({ ref: 'facetingAfterDistinct' }),
)

export type FacetingAfterDistinct = v.InferOutput<typeof FacetingAfterDistinctSchema>

export const PageSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    v.description('Page of search results to retrieve.'),
  ),
  v.metadata({ ref: 'page' }),
)

export type Page = v.InferOutput<typeof PageSchema>

export const LengthSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
    v.description('Number of hits to retrieve (used in combination with `offset`).'),
  ),
  v.metadata({ ref: 'length' }),
)

export type Length = v.InferOutput<typeof LengthSchema>

export const AroundLatLngSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'Coordinates for the center of a circle, expressed as a comma-separated string of latitude and longitude.\n\nOnly records included within a circle around this central location are included in the results.\nThe radius of the circle is determined by the `aroundRadius` and `minimumAroundRadius` settings.\nThis parameter is ignored if you also specify `insidePolygon` or `insideBoundingBox`.\n',
    ),
    v.metadata({ examples: ['40.71,-74.01'] }),
  ),
  v.metadata({ ref: 'aroundLatLng' }),
)

export type AroundLatLng = v.InferOutput<typeof AroundLatLngSchema>

export const AroundLatLngViaIPSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description("Whether to obtain the coordinates from the request's IP address."),
  ),
  v.metadata({ ref: 'aroundLatLngViaIP' }),
)

export type AroundLatLngViaIP = v.InferOutput<typeof AroundLatLngViaIPSchema>

export const AroundRadiusAllSchema = v.pipe(
  v.pipe(
    v.literal('all'),
    v.description("Return all records with a valid `_geoloc` attribute. Don't filter by distance."),
  ),
  v.metadata({ ref: 'aroundRadiusAll' }),
)

export type AroundRadiusAll = v.InferOutput<typeof AroundRadiusAllSchema>

export const AroundRadiusSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Maximum search radius around a central location in meters.'),
      ),
      AroundRadiusAllSchema,
    ]),
    v.description(
      'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
    ),
  ),
  v.metadata({ ref: 'aroundRadius' }),
)

export type AroundRadius = v.InferOutput<typeof AroundRadiusSchema>

export const AroundPrecisionFromValueSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
            ),
            v.metadata({ examples: [20] }),
          ),
          value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
            ),
          ),
        }),
      ),
      v.description('Range object with lower and upper values in meters to define custom ranges.'),
    ),
  ),
  v.metadata({ ref: 'aroundPrecisionFromValue' }),
)

export type AroundPrecisionFromValue = v.InferOutput<typeof AroundPrecisionFromValueSchema>

export const AroundPrecisionSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 10),
        v.description(
          'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
        ),
      ),
      AroundPrecisionFromValueSchema,
    ]),
    v.description(
      'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
    ),
  ),
  v.metadata({ ref: 'aroundPrecision' }),
)

export type AroundPrecision = v.InferOutput<typeof AroundPrecisionSchema>

export const MinimumAroundRadiusSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description(
      "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
    ),
  ),
  v.metadata({ ref: 'minimumAroundRadius' }),
)

export type MinimumAroundRadius = v.InferOutput<typeof MinimumAroundRadiusSchema>

export const InsideBoundingBoxArraySchema = v.pipe(
  v.pipe(
    v.array(v.pipe(v.array(v.number()), v.length(4))),
    v.description(
      'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
    ),
    v.metadata({
      examples: [
        [
          [47.3165, 4.9665, 47.3424, 5.0201],
          [40.9234, 2.1185, 38.643, 1.9916],
        ],
      ],
    }),
  ),
  v.metadata({ ref: 'insideBoundingBoxArray' }),
)

export type InsideBoundingBoxArray = v.InferOutput<typeof InsideBoundingBoxArraySchema>

export const InsideBoundingBoxSchema = v.pipe(
  v.union([v.string(), v.null(), InsideBoundingBoxArraySchema]),
  v.metadata({ ref: 'insideBoundingBox' }),
)

export type InsideBoundingBox = v.InferOutput<typeof InsideBoundingBoxSchema>

export const InsidePolygonSchema = v.pipe(
  v.pipe(
    v.array(v.pipe(v.array(v.number()), v.minLength(6), v.maxLength(20000))),
    v.description(
      'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
    ),
    v.metadata({
      examples: [
        [
          [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
          [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
        ],
      ],
    }),
  ),
  v.metadata({ ref: 'insidePolygon' }),
)

export type InsidePolygon = v.InferOutput<typeof InsidePolygonSchema>

export const SupportedLanguageSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('ISO code for a supported language.'),
  ),
  v.metadata({ ref: 'supportedLanguage' }),
)

export type SupportedLanguage = v.InferOutput<typeof SupportedLanguageSchema>

export const NaturalLanguagesSchema = v.pipe(
  v.pipe(
    v.optional(v.array(SupportedLanguageSchema), []),
    v.description(
      'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
    ),
  ),
  v.metadata({ ref: 'naturalLanguages' }),
)

export type NaturalLanguages = v.InferOutput<typeof NaturalLanguagesSchema>

export const RuleContextsSchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
    ),
    v.metadata({ examples: [['mobile']] }),
  ),
  v.metadata({ ref: 'ruleContexts' }),
)

export type RuleContexts = v.InferOutput<typeof RuleContextsSchema>

export const PersonalizationImpactSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
    v.description(
      'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
    ),
  ),
  v.metadata({ ref: 'personalizationImpact' }),
)

export type PersonalizationImpact = v.InferOutput<typeof PersonalizationImpactSchema>

export const UserTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Unique pseudonymous or anonymous user identifier.\n\nThis helps with analytics and click and conversion events.\nFor more information, see [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken).\n',
    ),
    v.metadata({ examples: ['test-user-123'] }),
  ),
  v.metadata({ ref: 'userToken' }),
)

export type UserToken = v.InferOutput<typeof UserTokenSchema>

export const GetRankingInfoSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the search response should include detailed ranking information.'),
  ),
  v.metadata({ ref: 'getRankingInfo' }),
)

export type GetRankingInfo = v.InferOutput<typeof GetRankingInfoSchema>

export const SynonymsSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), true),
    v.description("Whether to take into account an index's synonyms for this search."),
  ),
  v.metadata({ ref: 'synonyms' }),
)

export type Synonyms = v.InferOutput<typeof SynonymsSchema>

export const ClickAnalyticsSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
    ),
  ),
  v.metadata({ ref: 'clickAnalytics' }),
)

export type ClickAnalytics = v.InferOutput<typeof ClickAnalyticsSchema>

export const AnalyticsSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether this search will be included in Analytics.'),
  ),
  v.metadata({ ref: 'analytics' }),
)

export type Analytics = v.InferOutput<typeof AnalyticsSchema>

export const AnalyticsTagsSchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
    ),
  ),
  v.metadata({ ref: 'analyticsTags' }),
)

export type AnalyticsTags = v.InferOutput<typeof AnalyticsTagsSchema>

export const PercentileComputationSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether to include this search when calculating processing-time percentiles.'),
  ),
  v.metadata({ ref: 'percentileComputation' }),
)

export type PercentileComputation = v.InferOutput<typeof PercentileComputationSchema>

export const EnableABTestSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether to enable A/B testing for this search.'),
  ),
  v.metadata({ ref: 'enableABTest' }),
)

export type EnableABTest = v.InferOutput<typeof EnableABTestSchema>

export const BaseSearchParamsWithoutQuerySchema = v.pipe(
  v.strictObject({
    similarQuery: v.optional(SimilarQuerySchema),
    filters: v.optional(FiltersSchema),
    facetFilters: v.optional(FacetFiltersSchema),
    optionalFilters: v.optional(OptionalFiltersSchema),
    numericFilters: v.optional(NumericFiltersSchema),
    tagFilters: v.optional(TagFiltersSchema),
    sumOrFiltersScores: v.optional(SumOrFiltersScoresSchema),
    restrictSearchableAttributes: v.optional(RestrictSearchableAttributesSchema),
    facets: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
      ),
      v.metadata({ examples: [['*']] }),
    ),
    facetingAfterDistinct: v.optional(FacetingAfterDistinctSchema),
    page: v.optional(PageSchema),
    offset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Position of the first hit to retrieve.'),
      ),
    ),
    length: v.optional(LengthSchema),
    aroundLatLng: v.optional(AroundLatLngSchema),
    aroundLatLngViaIP: v.optional(AroundLatLngViaIPSchema),
    aroundRadius: v.optional(AroundRadiusSchema),
    aroundPrecision: v.optional(AroundPrecisionSchema),
    minimumAroundRadius: v.optional(MinimumAroundRadiusSchema),
    insideBoundingBox: v.optional(InsideBoundingBoxSchema),
    insidePolygon: v.optional(InsidePolygonSchema),
    naturalLanguages: v.optional(NaturalLanguagesSchema),
    ruleContexts: v.optional(RuleContextsSchema),
    personalizationImpact: v.optional(PersonalizationImpactSchema),
    userToken: v.optional(UserTokenSchema),
    getRankingInfo: v.optional(GetRankingInfoSchema),
    synonyms: v.optional(SynonymsSchema),
    clickAnalytics: v.optional(ClickAnalyticsSchema),
    analytics: v.optional(AnalyticsSchema),
    analyticsTags: v.optional(AnalyticsTagsSchema),
    percentileComputation: v.optional(PercentileComputationSchema),
    enableABTest: v.optional(EnableABTestSchema),
  }),
  v.metadata({ ref: 'baseSearchParamsWithoutQuery' }),
)

export type BaseSearchParamsWithoutQuery = v.InferOutput<typeof BaseSearchParamsWithoutQuerySchema>

export const BaseSearchParamsSchema = v.pipe(
  v.intersect([SearchParamsQuerySchema, BaseSearchParamsWithoutQuerySchema]),
  v.metadata({ ref: 'baseSearchParams' }),
)

export type BaseSearchParams = v.InferOutput<typeof BaseSearchParamsSchema>

export const AttributesToRetrieveSchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), ['*']),
    v.description(
      'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
    ),
    v.metadata({ examples: [['author', 'title', 'content']] }),
  ),
  v.metadata({ ref: 'attributesToRetrieve' }),
)

export type AttributesToRetrieve = v.InferOutput<typeof AttributesToRetrieveSchema>

export const RelevancyStrictnessSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 100),
    v.description(
      "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
    ),
    v.metadata({ examples: [90] }),
  ),
  v.metadata({ ref: 'relevancyStrictness' }),
)

export type RelevancyStrictness = v.InferOutput<typeof RelevancyStrictnessSchema>

export const AttributesToHighlightSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description(
      'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
    ),
    v.metadata({ examples: [['author', 'title', 'conten', 'content']] }),
  ),
  v.metadata({ ref: 'attributesToHighlight' }),
)

export type AttributesToHighlight = v.InferOutput<typeof AttributesToHighlightSchema>

export const AttributesToSnippetSchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
    ),
    v.metadata({ examples: [['content:80', 'description']] }),
  ),
  v.metadata({ ref: 'attributesToSnippet' }),
)

export type AttributesToSnippet = v.InferOutput<typeof AttributesToSnippetSchema>

export const HighlightPreTagSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), '<em>'),
    v.description(
      'HTML tag to insert before the highlighted parts in all highlighted results and snippets.',
    ),
  ),
  v.metadata({ ref: 'highlightPreTag' }),
)

export type HighlightPreTag = v.InferOutput<typeof HighlightPreTagSchema>

export const HighlightPostTagSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), '</em>'),
    v.description(
      'HTML tag to insert after the highlighted parts in all highlighted results and snippets.',
    ),
  ),
  v.metadata({ ref: 'highlightPostTag' }),
)

export type HighlightPostTag = v.InferOutput<typeof HighlightPostTagSchema>

export const SnippetEllipsisTextSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), '…'),
    v.description('String used as an ellipsis indicator when a snippet is truncated.'),
  ),
  v.metadata({ ref: 'snippetEllipsisText' }),
)

export type SnippetEllipsisText = v.InferOutput<typeof SnippetEllipsisTextSchema>

export const RestrictHighlightAndSnippetArraysSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
    ),
  ),
  v.metadata({ ref: 'restrictHighlightAndSnippetArrays' }),
)

export type RestrictHighlightAndSnippetArrays = v.InferOutput<
  typeof RestrictHighlightAndSnippetArraysSchema
>

export const HitsPerPageSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 20),
    v.description('Number of hits per page.'),
  ),
  v.metadata({ ref: 'hitsPerPage' }),
)

export type HitsPerPage = v.InferOutput<typeof HitsPerPageSchema>

export const MinWordSizefor1TypoSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 4),
    v.description(
      'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
    ),
  ),
  v.metadata({ ref: 'minWordSizefor1Typo' }),
)

export type MinWordSizefor1Typo = v.InferOutput<typeof MinWordSizefor1TypoSchema>

export const MinWordSizefor2TyposSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 8),
    v.description(
      'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
    ),
  ),
  v.metadata({ ref: 'minWordSizefor2Typos' }),
)

export type MinWordSizefor2Typos = v.InferOutput<typeof MinWordSizefor2TyposSchema>

export const TypoToleranceEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['min', 'strict', 'true', 'false']),
    v.description(
      '- `min`. Return matches with the lowest number of typos.\n  For example, if you have matches without typos, only include those.\n  But if there are no matches without typos (with 1 typo), include matches with 1 typo (2 typos).\n- `strict`. Return matches with the two lowest numbers of typos.\n  With `strict`, the Typo ranking criterion is applied first in the `ranking` setting.\n',
    ),
  ),
  v.metadata({ ref: 'typoToleranceEnum' }),
)

export type TypoToleranceEnum = v.InferOutput<typeof TypoToleranceEnumSchema>

export const TypoToleranceSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
        ),
      ),
      TypoToleranceEnumSchema,
    ]),
    v.description(
      'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
    ),
  ),
  v.metadata({ ref: 'typoTolerance' }),
)

export type TypoTolerance = v.InferOutput<typeof TypoToleranceSchema>

export const AllowTyposOnNumericTokensSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
    ),
  ),
  v.metadata({ ref: 'allowTyposOnNumericTokens' }),
)

export type AllowTyposOnNumericTokens = v.InferOutput<typeof AllowTyposOnNumericTokensSchema>

export const DisableTypoToleranceOnAttributesSchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
    ),
    v.metadata({ examples: [['sku']] }),
  ),
  v.metadata({ ref: 'disableTypoToleranceOnAttributes' }),
)

export type DisableTypoToleranceOnAttributes = v.InferOutput<
  typeof DisableTypoToleranceOnAttributesSchema
>

export const BooleanStringSchema = v.pipe(
  v.picklist(['true', 'false']),
  v.metadata({ ref: 'booleanString' }),
)

export type BooleanString = v.InferOutput<typeof BooleanStringSchema>

export const IgnorePluralsSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.array(SupportedLanguageSchema),
        v.description(
          'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
        ),
      ),
      BooleanStringSchema,
      v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
        ),
      ),
    ]),
    v.description(
      'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
    ),
    v.metadata({ examples: [['ca', 'es']] }),
  ),
  v.metadata({ ref: 'ignorePlurals' }),
)

export type IgnorePlurals = v.InferOutput<typeof IgnorePluralsSchema>

export const RemoveStopWordsSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.array(SupportedLanguageSchema),
        v.description(
          'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
        ),
      ),
      v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
        ),
      ),
    ]),
    v.description(
      'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
    ),
    v.metadata({ examples: [['ca', 'es']] }),
  ),
  v.metadata({ ref: 'removeStopWords' }),
)

export type RemoveStopWords = v.InferOutput<typeof RemoveStopWordsSchema>

export const QueryLanguagesSchema = v.pipe(
  v.pipe(
    v.optional(v.array(SupportedLanguageSchema), []),
    v.description(
      "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
    ),
    v.metadata({ examples: [['es']] }),
  ),
  v.metadata({ ref: 'queryLanguages' }),
)

export type QueryLanguages = v.InferOutput<typeof QueryLanguagesSchema>

export const DecompoundQuerySchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
    ),
  ),
  v.metadata({ ref: 'decompoundQuery' }),
)

export type DecompoundQuery = v.InferOutput<typeof DecompoundQuerySchema>

export const EnableRulesSchema = v.pipe(
  v.pipe(v.optional(v.boolean(), true), v.description('Whether to enable rules.')),
  v.metadata({ ref: 'enableRules' }),
)

export type EnableRules = v.InferOutput<typeof EnableRulesSchema>

export const EnablePersonalizationSchema = v.pipe(
  v.pipe(v.optional(v.boolean(), false), v.description('Whether to enable Personalization.')),
  v.metadata({ ref: 'enablePersonalization' }),
)

export type EnablePersonalization = v.InferOutput<typeof EnablePersonalizationSchema>

export const QueryTypeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['prefixLast', 'prefixAll', 'prefixNone']), 'prefixLast'),
    v.description(
      'Determines if and how query words are interpreted as prefixes.\n\nBy default, only the last query word is treated as a prefix (`prefixLast`).\nTo turn off prefix search, use `prefixNone`.\nAvoid `prefixAll`, which treats all query words as prefixes.\nThis might lead to counterintuitive results and makes your search slower.\n\nFor more information, see [Prefix searching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/prefix-searching).\n',
    ),
  ),
  v.metadata({ ref: 'queryType' }),
)

export type QueryType = v.InferOutput<typeof QueryTypeSchema>

export const RemoveWordsIfNoResultsSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['none', 'lastWords', 'firstWords', 'allOptional']), 'none'),
    v.description(
      "Strategy for removing words from the query when it doesn't return any results.\nThis helps to avoid returning empty search results.\n\n- `none`.\n  No words are removed when a query doesn't return results.\n\n- `lastWords`.\n  Treat the last (then second to last, then third to last) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `firstWords`.\n  Treat the first (then second, then third) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `allOptional`.\n  Treat all words as optional.\n\nFor more information, see [Remove words to improve results](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/in-depth/why-use-remove-words-if-no-results).\n",
    ),
    v.metadata({ examples: ['firstWords'] }),
  ),
  v.metadata({ ref: 'removeWordsIfNoResults' }),
)

export type RemoveWordsIfNoResults = v.InferOutput<typeof RemoveWordsIfNoResultsSchema>

export const ModeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['neuralSearch', 'keywordSearch']), 'keywordSearch'),
    v.description(
      'Search mode the index will use to query for results.\n\nThis setting only applies to indices, for which Algolia enabled NeuralSearch for you.\n',
    ),
  ),
  v.metadata({ ref: 'mode' }),
)

export type Mode = v.InferOutput<typeof ModeSchema>

export const SemanticSearchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventSources: v.union([
          v.pipe(
            v.array(v.string()),
            v.description(
              'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
            ),
          ),
          v.null(),
        ]),
      }),
    ),
    v.description(
      'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
    ),
  ),
  v.metadata({ ref: 'semanticSearch' }),
)

export type SemanticSearch = v.InferOutput<typeof SemanticSearchSchema>

export const AdvancedSyntaxSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
    ),
  ),
  v.metadata({ ref: 'advancedSyntax' }),
)

export type AdvancedSyntax = v.InferOutput<typeof AdvancedSyntaxSchema>

export const OptionalWordsArraySchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
    ),
    v.metadata({ examples: [['blue', 'iphone case']] }),
  ),
  v.metadata({ ref: 'optionalWordsArray' }),
)

export type OptionalWordsArray = v.InferOutput<typeof OptionalWordsArraySchema>

export const OptionalWordsSchema = v.pipe(
  v.pipe(
    v.union([v.string(), v.null(), OptionalWordsArraySchema]),
    v.description(
      'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
    ),
  ),
  v.metadata({ ref: 'optionalWords' }),
)

export type OptionalWords = v.InferOutput<typeof OptionalWordsSchema>

export const DisableExactOnAttributesSchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
    ),
    v.metadata({ examples: [['description']] }),
  ),
  v.metadata({ ref: 'disableExactOnAttributes' }),
)

export type DisableExactOnAttributes = v.InferOutput<typeof DisableExactOnAttributesSchema>

export const ExactOnSingleWordQuerySchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['attribute', 'none', 'word']), 'attribute'),
    v.description(
      'Determines how the [Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes) is computed when the search query has only one word.\n\n- `attribute`.\n  The Exact ranking criterion is 1 if the query word and attribute value are the same.\n  For example, a search for "road" will match the value "road", but not "road trip".\n\n- `none`.\n  The Exact ranking criterion is ignored on single-word searches.\n\n- `word`.\n  The Exact ranking criterion is 1 if the query word is found in the attribute value.\n  The query word must have at least 3 characters and must not be a stop word.\n  Only exact matches will be highlighted,\n  partial and prefix matches won\'t.\n',
    ),
  ),
  v.metadata({ ref: 'exactOnSingleWordQuery' }),
)

export type ExactOnSingleWordQuery = v.InferOutput<typeof ExactOnSingleWordQuerySchema>

export const AlternativesAsExactSchema = v.pipe(
  v.picklist(['ignorePlurals', 'singleWordSynonym', 'multiWordsSynonym', 'ignoreConjugations']),
  v.metadata({ ref: 'alternativesAsExact' }),
)

export type AlternativesAsExact = v.InferOutput<typeof AlternativesAsExactSchema>

export const IndexSettingsAlternativesAsExactSchema = v.pipe(
  v.pipe(
    v.optional(v.array(AlternativesAsExactSchema), ['ignorePlurals', 'singleWordSynonym']),
    v.description(
      'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
    ),
  ),
  v.metadata({ ref: 'IndexSettings_alternativesAsExact' }),
)

export type IndexSettingsAlternativesAsExact = v.InferOutput<
  typeof IndexSettingsAlternativesAsExactSchema
>

export const AdvancedSyntaxFeaturesSchema = v.pipe(
  v.picklist(['exactPhrase', 'excludeWords']),
  v.metadata({ ref: 'advancedSyntaxFeatures' }),
)

export type AdvancedSyntaxFeatures = v.InferOutput<typeof AdvancedSyntaxFeaturesSchema>

export const IndexSettingsAdvancedSyntaxFeaturesSchema = v.pipe(
  v.pipe(
    v.optional(v.array(AdvancedSyntaxFeaturesSchema), ['exactPhrase', 'excludeWords']),
    v.description(
      'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
    ),
  ),
  v.metadata({ ref: 'IndexSettings_advancedSyntaxFeatures' }),
)

export type IndexSettingsAdvancedSyntaxFeatures = v.InferOutput<
  typeof IndexSettingsAdvancedSyntaxFeaturesSchema
>

export const DistinctSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.boolean(),
        v.description(
          'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
        ),
      ),
      v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4)), 0),
        v.description(
          "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
        ),
      ),
    ]),
    v.description(
      'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
    ),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'distinct' }),
)

export type Distinct = v.InferOutput<typeof DistinctSchema>

export const ReplaceSynonymsInHighlightSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
    ),
  ),
  v.metadata({ ref: 'replaceSynonymsInHighlight' }),
)

export type ReplaceSynonymsInHighlight = v.InferOutput<typeof ReplaceSynonymsInHighlightSchema>

export const MinProximitySchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)), 1),
    v.description(
      'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
    ),
  ),
  v.metadata({ ref: 'minProximity' }),
)

export type MinProximity = v.InferOutput<typeof MinProximitySchema>

export const ResponseFieldsSchema = v.pipe(
  v.pipe(
    v.optional(v.array(v.string()), ['*']),
    v.description(
      "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
    ),
  ),
  v.metadata({ ref: 'responseFields' }),
)

export type ResponseFields = v.InferOutput<typeof ResponseFieldsSchema>

export const MaxValuesPerFacetSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1000)), 100),
    v.description('Maximum number of facet values to return for each facet.'),
  ),
  v.metadata({ ref: 'maxValuesPerFacet' }),
)

export type MaxValuesPerFacet = v.InferOutput<typeof MaxValuesPerFacetSchema>

export const SortFacetValuesBySchema = v.pipe(
  v.pipe(
    v.optional(v.string(), 'count'),
    v.description(
      "Order in which to retrieve facet values.\n- `count`.\n  Facet values are retrieved by decreasing count.\n  The count is the number of matching records containing this facet value.\n- `alpha`.\n  Retrieve facet values alphabetically.\nThis setting doesn't influence how facet values are displayed in your UI (see `renderingContent`).\nFor more information, see [facet value display](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/facet-display/js).\n",
    ),
  ),
  v.metadata({ ref: 'sortFacetValuesBy' }),
)

export type SortFacetValuesBy = v.InferOutput<typeof SortFacetValuesBySchema>

export const AttributeCriteriaComputedByMinProximitySchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
    ),
  ),
  v.metadata({ ref: 'attributeCriteriaComputedByMinProximity' }),
)

export type AttributeCriteriaComputedByMinProximity = v.InferOutput<
  typeof AttributeCriteriaComputedByMinProximitySchema
>

export const AttributeCriteriaComputedBySchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['minProximity', 'best', 'sum']), 'best'),
    v.description(
      "Strategy for computing the Attribute ranking criterion.\nThis mainly affects multi-word queries with matches in more than one attribute.\n\nThe `ranking` setting decides whether `best` takes effect.\nWhen Attribute comes after Proximity, which is the default order, the engine always uses the `minProximity` strategy and ignores `best`.\nTo select `best`, move Attribute before Proximity in `ranking`.\nThe `sum` strategy applies in both orders.\n\n- `minProximity`.\n  Pick the best matching attribute from the attributes that form the best proximity score.\n  On an ordered attribute, the match position breaks ties.\n- `best`.\n  Pick the best matching attribute from all attributes that match any query word.\n  On an ordered attribute, the match position breaks ties.\n- `sum`.\n  Add up a score for every query word instead of picking one attribute.\n  Each word's score comes from the attribute it matched, and from its position in that attribute when the attribute is ordered.\n  A query word that matches nothing adds a large penalty.\n  A record with a lower total ranks higher.\n  A record therefore cannot rank high only because one word of a multi-word query matched a top attribute.\n  Use `sum` with short, relevant attributes, and set long-text attributes to unordered.\n",
    ),
  ),
  v.metadata({ ref: 'attributeCriteriaComputedBy' }),
)

export type AttributeCriteriaComputedBy = v.InferOutput<typeof AttributeCriteriaComputedBySchema>

export const OrderSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description(
      'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
    ),
  ),
  v.metadata({ ref: 'order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const FacetsSchema = v.pipe(
  v.pipe(v.partial(v.strictObject({ order: OrderSchema })), v.description('Order of facet names.')),
  v.metadata({ ref: 'facets' }),
)

export type Facets = v.InferOutput<typeof FacetsSchema>

export const SortRemainingBySchema = v.pipe(
  v.pipe(
    v.picklist(['count', 'alpha', 'hidden']),
    v.description(
      "Order of facet values that aren't explicitly positioned with the `order` setting.\n\n- `count`.\n  Order remaining facet values by decreasing count.\n  The count is the number of matching records containing this facet value.\n\n- `alpha`.\n  Sort facet values alphabetically.\n\n- `hidden`.\n  Don't show facet values that aren't explicitly positioned.\n",
    ),
  ),
  v.metadata({ ref: 'sortRemainingBy' }),
)

export type SortRemainingBy = v.InferOutput<typeof SortRemainingBySchema>

export const HideSchema = v.pipe(
  v.pipe(v.array(v.string()), v.description('Hide facet values.')),
  v.metadata({ ref: 'hide' }),
)

export type Hide = v.InferOutput<typeof HideSchema>

export const ValueSchema = v.pipe(
  v.partial(
    v.strictObject({
      order: OrderSchema,
      sortRemainingBy: SortRemainingBySchema,
      hide: HideSchema,
    }),
  ),
  v.metadata({ ref: 'value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const ValuesSchema = v.pipe(
  v.pipe(
    v.record(v.string(), ValueSchema),
    v.description('Order of facet values. One object for each facet.'),
  ),
  v.metadata({ ref: 'values' }),
)

export type Values = v.InferOutput<typeof ValuesSchema>

export const FacetOrderingSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ facets: FacetsSchema, values: ValuesSchema })),
    v.description('Order of facet names and facet values in your UI.'),
  ),
  v.metadata({ ref: 'facetOrdering' }),
)

export type FacetOrdering = v.InferOutput<typeof FacetOrderingSchema>

export const RedirectURLSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ url: v.string() })),
    v.description('The redirect rule container.'),
  ),
  v.metadata({ ref: 'redirectURL' }),
)

export type RedirectURL = v.InferOutput<typeof RedirectURLSchema>

export const BannerImageUrlSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ url: v.string() })),
    v.description('URL for an image to show inside a banner.'),
  ),
  v.metadata({ ref: 'bannerImageUrl' }),
)

export type BannerImageUrl = v.InferOutput<typeof BannerImageUrlSchema>

export const BannerImageSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ urls: v.array(BannerImageUrlSchema), title: v.string() })),
    v.description('Image to show inside a banner.'),
  ),
  v.metadata({ ref: 'bannerImage' }),
)

export type BannerImage = v.InferOutput<typeof BannerImageSchema>

export const BannerLinkSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ url: v.string() })),
    v.description('Link for a banner defined in the Merchandising Studio.'),
  ),
  v.metadata({ ref: 'bannerLink' }),
)

export type BannerLink = v.InferOutput<typeof BannerLinkSchema>

export const BannerSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ image: BannerImageSchema, link: BannerLinkSchema })),
    v.description('Banner with image and link to redirect users.'),
  ),
  v.metadata({ ref: 'banner' }),
)

export type Banner = v.InferOutput<typeof BannerSchema>

export const BannersSchema = v.pipe(
  v.pipe(
    v.array(BannerSchema),
    v.description('Banners defined in the Merchandising Studio for a given search.'),
  ),
  v.metadata({ ref: 'banners' }),
)

export type Banners = v.InferOutput<typeof BannersSchema>

export const ResultCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether to show the Result Card for the current search.'),
        ),
      }),
    ),
    v.description('Agent Studio Result Card to display for a given search.'),
  ),
  v.metadata({ ref: 'resultCard' }),
)

export type ResultCard = v.InferOutput<typeof ResultCardSchema>

export const WidgetsSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ banners: BannersSchema, resultCard: ResultCardSchema })),
    v.description('Widgets returned from any rules that are applied to the current search.'),
  ),
  v.metadata({ ref: 'widgets' }),
)

export type Widgets = v.InferOutput<typeof WidgetsSchema>

export const RenderingContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        facetOrdering: FacetOrderingSchema,
        redirect: RedirectURLSchema,
        widgets: WidgetsSchema,
      }),
    ),
    v.description(
      'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
    ),
  ),
  v.metadata({ ref: 'renderingContent' }),
)

export type RenderingContent = v.InferOutput<typeof RenderingContentSchema>

export const EnableReRankingSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
    ),
  ),
  v.metadata({ ref: 'enableReRanking' }),
)

export type EnableReRanking = v.InferOutput<typeof EnableReRankingSchema>

type ReRankingApplyFilterType = ReRankingApplyFilterType[] | string

export const ReRankingApplyFilterSchema: v.GenericSchema<ReRankingApplyFilterType> = v.pipe(
  v.pipe(
    v.union([v.array(v.lazy(() => ReRankingApplyFilterSchema)), v.string()]),
    v.description(
      'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
    ),
  ),
  v.metadata({ ref: 'reRankingApplyFilter' }),
)

export type ReRankingApplyFilter = v.InferOutput<typeof ReRankingApplyFilterSchema>

export const IndexSettingsAsSearchParamsSchema = v.pipe(
  v.strictObject({
    attributesToRetrieve: v.optional(AttributesToRetrieveSchema),
    ranking: v.pipe(
      v.optional(v.array(v.string()), [
        'typo',
        'geo',
        'words',
        'filters',
        'proximity',
        'attribute',
        'exact',
        'custom',
      ]),
      v.description(
        'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
      ),
    ),
    relevancyStrictness: v.optional(RelevancyStrictnessSchema),
    attributesToHighlight: v.optional(AttributesToHighlightSchema),
    attributesToSnippet: v.optional(AttributesToSnippetSchema),
    highlightPreTag: v.optional(HighlightPreTagSchema),
    highlightPostTag: v.optional(HighlightPostTagSchema),
    snippetEllipsisText: v.optional(SnippetEllipsisTextSchema),
    restrictHighlightAndSnippetArrays: v.optional(RestrictHighlightAndSnippetArraysSchema),
    hitsPerPage: v.optional(HitsPerPageSchema),
    minWordSizefor1Typo: v.optional(MinWordSizefor1TypoSchema),
    minWordSizefor2Typos: v.optional(MinWordSizefor2TyposSchema),
    typoTolerance: v.optional(TypoToleranceSchema),
    allowTyposOnNumericTokens: v.optional(AllowTyposOnNumericTokensSchema),
    disableTypoToleranceOnAttributes: v.optional(DisableTypoToleranceOnAttributesSchema),
    ignorePlurals: v.optional(IgnorePluralsSchema),
    removeStopWords: v.optional(RemoveStopWordsSchema),
    queryLanguages: v.optional(QueryLanguagesSchema),
    decompoundQuery: v.optional(DecompoundQuerySchema),
    enableRules: v.optional(EnableRulesSchema),
    enablePersonalization: v.optional(EnablePersonalizationSchema),
    queryType: v.optional(QueryTypeSchema),
    removeWordsIfNoResults: v.optional(RemoveWordsIfNoResultsSchema),
    mode: v.optional(ModeSchema),
    semanticSearch: v.optional(SemanticSearchSchema),
    advancedSyntax: v.optional(AdvancedSyntaxSchema),
    optionalWords: v.optional(OptionalWordsSchema),
    disableExactOnAttributes: v.optional(DisableExactOnAttributesSchema),
    exactOnSingleWordQuery: v.optional(ExactOnSingleWordQuerySchema),
    alternativesAsExact: v.optional(IndexSettingsAlternativesAsExactSchema),
    advancedSyntaxFeatures: v.optional(IndexSettingsAdvancedSyntaxFeaturesSchema),
    distinct: v.optional(DistinctSchema),
    replaceSynonymsInHighlight: v.optional(ReplaceSynonymsInHighlightSchema),
    minProximity: v.optional(MinProximitySchema),
    responseFields: v.optional(ResponseFieldsSchema),
    maxValuesPerFacet: v.optional(MaxValuesPerFacetSchema),
    sortFacetValuesBy: v.optional(SortFacetValuesBySchema),
    attributeCriteriaComputedByMinProximity: v.optional(
      AttributeCriteriaComputedByMinProximitySchema,
    ),
    attributeCriteriaComputedBy: v.optional(AttributeCriteriaComputedBySchema),
    renderingContent: v.optional(RenderingContentSchema),
    enableReRanking: v.optional(EnableReRankingSchema),
    reRankingApplyFilter: v.optional(v.union([ReRankingApplyFilterSchema, v.null()])),
  }),
  v.metadata({ ref: 'indexSettingsAsSearchParams' }),
)

export type IndexSettingsAsSearchParams = v.InferOutput<typeof IndexSettingsAsSearchParamsSchema>

export const AllowReRankingOnPersonalizationSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
    ),
  ),
  v.metadata({ ref: 'allowReRankingOnPersonalization' }),
)

export type AllowReRankingOnPersonalization = v.InferOutput<
  typeof AllowReRankingOnPersonalizationSchema
>

export const SearchParamsAllowReRankingSchema = v.pipe(
  v.partial(
    v.strictObject({ allowReRankingOnPersonalization: AllowReRankingOnPersonalizationSchema }),
  ),
  v.metadata({ ref: 'searchParamsAllowReRanking' }),
)

export type SearchParamsAllowReRanking = v.InferOutput<typeof SearchParamsAllowReRankingSchema>

export const SearchParamsObjectSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseSearchParamsSchema,
      IndexSettingsAsSearchParamsSchema,
      SearchParamsAllowReRankingSchema,
    ]),
    v.description('Each parameter value, including the `query` must not be larger than 512 bytes.'),
  ),
  v.metadata({ ref: 'searchParamsObject' }),
)

export type SearchParamsObject = v.InferOutput<typeof SearchParamsObjectSchema>

export const SearchParamsSchema = v.pipe(
  v.union([SearchParamsStringSchema, SearchParamsObjectSchema]),
  v.metadata({ ref: 'searchParams' }),
)

export type SearchParams = v.InferOutput<typeof SearchParamsSchema>

export const ProcessingTimeMSSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time the server took to process the request, in milliseconds.'),
    v.metadata({ examples: [20] }),
  ),
  v.metadata({ ref: 'processingTimeMS' }),
)

export type ProcessingTimeMS = v.InferOutput<typeof ProcessingTimeMSSchema>

export const RedirectRuleIndexMetadataSchema = v.pipe(
  v.object({
    source: v.pipe(v.string(), v.description('Source index for the redirect rule.')),
    dest: v.pipe(v.string(), v.description('Destination index for the redirect rule.')),
    reason: v.pipe(v.string(), v.description('Reason for the redirect rule.')),
    succeed: v.pipe(v.boolean(), v.description('Redirect rule status.')),
    data: v.pipe(v.object({ ruleObjectID: v.string() }), v.description('Redirect rule data.')),
  }),
  v.metadata({ ref: 'RedirectRuleIndexMetadata' }),
)

export type RedirectRuleIndexMetadata = v.InferOutput<typeof RedirectRuleIndexMetadataSchema>

export const UserDataSchema = v.pipe(
  v.pipe(
    v.optional(v.any(), {}),
    v.description('An object with custom data.\n\nYou can store up to 32kB as custom data.\n'),
    v.metadata({
      examples: [{ settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' }],
    }),
  ),
  v.metadata({ ref: 'userData' }),
)

export type UserData = v.InferOutput<typeof UserDataSchema>

export const BaseSearchResponseSchema = v.pipe(
  v.partial(
    v.looseObject({
      abTestID: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A/B test ID. This is only included in the response for indices that are part of an A/B test.',
        ),
      ),
      abTestVariantID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'Variant ID. This is only included in the response for indices that are part of an A/B test.',
        ),
      ),
      aroundLatLng: v.pipe(
        v.pipe(v.string(), v.regex(/^(-?\d+(\.\d+)?),\s*(-?\d+(\.\d+)?)$/)),
        v.description('Computed geographical location.'),
        v.metadata({ examples: ['40.71,-74.01'] }),
      ),
      automaticRadius: v.pipe(
        v.string(),
        v.description('Distance from a central coordinate provided by `aroundLatLng`.'),
      ),
      exhaustive: v.pipe(
        v.partial(
          v.object({
            facetsCount: v.pipe(
              v.boolean(),
              v.description(
                'Whether the facet count is exhaustive (`true`) or approximate (`false`). See the [related discussion](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
              ),
            ),
            facetValues: v.pipe(
              v.boolean(),
              v.description('The value is `false` if not all facet values are retrieved.'),
            ),
            nbHits: v.pipe(
              v.boolean(),
              v.description(
                'Whether the `nbHits` is exhaustive (`true`) or approximate (`false`). When the query takes more than 50ms to be processed, the engine makes an approximation. This can happen when using complex filters on millions of records, when typo-tolerance was not exhaustive, or when enough hits have been retrieved (for example, after the engine finds 10,000 exact matches). `nbHits` is reported as non-exhaustive whenever an approximation is made, even if the approximation didn’t, in the end, impact the exhaustivity of the query.',
              ),
            ),
            rulesMatch: v.pipe(
              v.boolean(),
              v.description(
                'Rules matching exhaustivity. The value is `false` if rules were enable for this query, and could not be fully processed due a timeout. This is generally caused by the number of alternatives (such as typos) which is too large.',
              ),
            ),
            typo: v.pipe(
              v.boolean(),
              v.description(
                'Whether the typo search was exhaustive (`true`) or approximate (`false`). An approximation is done when the typo search query part takes more than 10% of the query budget (ie. 5ms by default) to be processed (this can happen when a lot of typo alternatives exist for the query). This field will not be included when typo-tolerance is entirely disabled.',
              ),
            ),
          }),
        ),
        v.description(
          'Whether certain properties of the search response are calculated exhaustive (exact) or approximated.',
        ),
      ),
      appliedRules: v.pipe(v.array(v.object({})), v.description('Rules applied to the query.')),
      exhaustiveFacetsCount: v.pipe(
        v.boolean(),
        v.description('See the `facetsCount` field of the `exhaustive` object in the response.'),
        v.metadata({ deprecated: true }),
      ),
      exhaustiveNbHits: v.pipe(
        v.boolean(),
        v.description('See the `nbHits` field of the `exhaustive` object in the response.'),
        v.metadata({ deprecated: true }),
      ),
      exhaustiveTypo: v.pipe(
        v.boolean(),
        v.description('See the `typo` field of the `exhaustive` object in the response.'),
        v.metadata({ deprecated: true }),
      ),
      facets: v.pipe(
        v.record(v.string(), v.record(v.string(), v.pipe(v.number(), v.integer()))),
        v.description('Facet counts.'),
        v.metadata({ examples: [{ category: { food: 1, tech: 42 } }] }),
      ),
      facets_stats: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              min: v.pipe(v.number(), v.description('Minimum value in the results.')),
              max: v.pipe(v.number(), v.description('Maximum value in the results.')),
              avg: v.pipe(v.number(), v.description('Average facet value in the results.')),
              sum: v.pipe(v.number(), v.description('Sum of all values in the results.')),
            }),
          ),
        ),
        v.description('Statistics for numerical facets.'),
      ),
      index: v.pipe(
        v.string(),
        v.description('Index name used for the query.'),
        v.metadata({ examples: ['indexName'] }),
      ),
      indexUsed: v.pipe(
        v.string(),
        v.description(
          "Index name used for the query. During A/B testing, the targeted index isn't always the index used by the query.",
        ),
        v.metadata({ examples: ['indexNameAlt'] }),
      ),
      message: v.pipe(v.string(), v.description('Warnings about the query.')),
      nbSortedHits: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of hits selected and sorted by the relevant sort algorithm.'),
        v.metadata({ examples: [20] }),
      ),
      parsedQuery: v.pipe(
        v.string(),
        v.description(
          'Post-[normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/#what-does-normalization-mean) query string that will be searched.',
        ),
        v.metadata({ examples: ['george clo'] }),
      ),
      processingTimeMS: ProcessingTimeMSSchema,
      processingTimingsMS: v.pipe(
        v.object({}),
        v.description(
          'Experimental. List of processing steps and their times, in milliseconds. You can use this list to investigate performance issues.',
        ),
      ),
      queryAfterRemoval: v.pipe(
        v.string(),
        v.description(
          'Markup text indicating which parts of the original query have been removed to retrieve a non-empty result set.',
        ),
      ),
      redirect: v.pipe(
        v.partial(v.object({ index: v.array(RedirectRuleIndexMetadataSchema) })),
        v.description(
          '[Redirect results to a URL](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/redirects), this this parameter is for internal use only.\n',
        ),
      ),
      renderingContent: RenderingContentSchema,
      serverTimeMS: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time the server took to process the request, in milliseconds.'),
        v.metadata({ examples: [20] }),
      ),
      serverUsed: v.pipe(
        v.string(),
        v.description('Host name of the server that processed the request.'),
        v.metadata({ examples: ['c2-uk-3.algolia.net'] }),
      ),
      userData: UserDataSchema,
      queryID: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the query. This is used for [click analytics](https://www.algolia.com/doc/guides/analytics/click-analytics).',
        ),
        v.metadata({ examples: ['a00dbc80a8d13c4565a442e7e2dca80a'] }),
      ),
      _automaticInsights: v.pipe(
        v.boolean(),
        v.description('Whether automatic events collection is enabled for the application.'),
      ),
    }),
  ),
  v.metadata({ ref: 'baseSearchResponse' }),
)

export type BaseSearchResponse = v.InferOutput<typeof BaseSearchResponseSchema>

export const NbHitsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of results (hits).'),
    v.metadata({ examples: [20] }),
  ),
  v.metadata({ ref: 'nbHits' }),
)

export type NbHits = v.InferOutput<typeof NbHitsSchema>

export const NbPagesSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of pages of results.'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'nbPages' }),
)

export type NbPages = v.InferOutput<typeof NbPagesSchema>

export const SearchPaginationSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: PageSchema,
      nbHits: NbHitsSchema,
      nbPages: NbPagesSchema,
      hitsPerPage: HitsPerPageSchema,
    }),
  ),
  v.metadata({ ref: 'SearchPagination' }),
)

export type SearchPagination = v.InferOutput<typeof SearchPaginationSchema>

export const ObjectIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Unique record identifier.'),
    v.metadata({ examples: ['test-record-123'] }),
  ),
  v.metadata({ ref: 'objectID' }),
)

export type ObjectID = v.InferOutput<typeof ObjectIDSchema>

export const HighlightedValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Highlighted attribute value, including HTML tags.'),
    v.metadata({ examples: ['<em>George</em> <em>Clo</em>oney'] }),
  ),
  v.metadata({ ref: 'highlightedValue' }),
)

export type HighlightedValue = v.InferOutput<typeof HighlightedValueSchema>

export const MatchLevelSchema = v.pipe(
  v.pipe(
    v.picklist(['none', 'partial', 'full']),
    v.description('Whether the whole query string matches or only a part.'),
  ),
  v.metadata({ ref: 'matchLevel' }),
)

export type MatchLevel = v.InferOutput<typeof MatchLevelSchema>

export const HighlightResultOptionSchema = v.pipe(
  v.pipe(
    v.strictObject({
      value: HighlightedValueSchema,
      matchLevel: MatchLevelSchema,
      matchedWords: v.pipe(
        v.array(v.string()),
        v.description('List of matched words from the search query.'),
        v.metadata({ examples: [['action']] }),
      ),
      fullyHighlighted: v.optional(
        v.pipe(v.boolean(), v.description('Whether the entire attribute value is highlighted.')),
      ),
    }),
    v.description('Surround words that match the query with HTML tags for highlighting.'),
  ),
  v.metadata({ ref: 'highlightResultOption' }),
)

export type HighlightResultOption = v.InferOutput<typeof HighlightResultOptionSchema>

type HighlightResultMapType = { [key: string]: v.InferOutput<typeof HighlightResultSchema> }

export const HighlightResultMapSchema: v.GenericSchema<HighlightResultMapType> = v.pipe(
  v.pipe(
    v.record(
      v.string(),
      v.lazy(() => HighlightResultSchema),
    ),
    v.description('Surround words that match the query with HTML tags for highlighting.'),
  ),
  v.metadata({ ref: 'highlightResultMap' }),
)

export type HighlightResultMap = v.InferOutput<typeof HighlightResultMapSchema>

type HighlightResultType =
  | v.InferOutput<typeof HighlightResultOptionSchema>
  | v.InferOutput<typeof HighlightResultMapSchema>
  | v.InferOutput<typeof HighlightResultArraySchema>

export const HighlightResultSchema: v.GenericSchema<HighlightResultType> = v.pipe(
  v.union([
    HighlightResultOptionSchema,
    v.lazy(() => HighlightResultMapSchema),
    v.lazy(() => HighlightResultArraySchema),
  ]),
  v.metadata({ ref: 'highlightResult' }),
)

export type HighlightResult = v.InferOutput<typeof HighlightResultSchema>

type HighlightResultArrayType = v.InferOutput<typeof HighlightResultSchema>[]

export const HighlightResultArraySchema: v.GenericSchema<HighlightResultArrayType> = v.pipe(
  v.pipe(
    v.array(v.lazy(() => HighlightResultSchema)),
    v.description('Surround words that match the query with HTML tags for highlighting.'),
  ),
  v.metadata({ ref: 'highlightResultArray' }),
)

export type HighlightResultArray = v.InferOutput<typeof HighlightResultArraySchema>

export const SnippetResultOptionSchema = v.pipe(
  v.pipe(
    v.strictObject({ value: HighlightedValueSchema, matchLevel: MatchLevelSchema }),
    v.description('Snippets that show the context around a matching search query.'),
  ),
  v.metadata({ ref: 'snippetResultOption' }),
)

export type SnippetResultOption = v.InferOutput<typeof SnippetResultOptionSchema>

type SnippetResultMapType = { [key: string]: v.InferOutput<typeof SnippetResultSchema> }

export const SnippetResultMapSchema: v.GenericSchema<SnippetResultMapType> = v.pipe(
  v.pipe(
    v.record(
      v.string(),
      v.lazy(() => SnippetResultSchema),
    ),
    v.description('Snippets that show the context around a matching search query.'),
  ),
  v.metadata({ ref: 'snippetResultMap' }),
)

export type SnippetResultMap = v.InferOutput<typeof SnippetResultMapSchema>

type SnippetResultType =
  | v.InferOutput<typeof SnippetResultOptionSchema>
  | v.InferOutput<typeof SnippetResultMapSchema>
  | v.InferOutput<typeof SnippetResultArraySchema>

export const SnippetResultSchema: v.GenericSchema<SnippetResultType> = v.pipe(
  v.union([
    SnippetResultOptionSchema,
    v.lazy(() => SnippetResultMapSchema),
    v.lazy(() => SnippetResultArraySchema),
  ]),
  v.metadata({ ref: 'snippetResult' }),
)

export type SnippetResult = v.InferOutput<typeof SnippetResultSchema>

type SnippetResultArrayType = v.InferOutput<typeof SnippetResultSchema>[]

export const SnippetResultArraySchema: v.GenericSchema<SnippetResultArrayType> = v.pipe(
  v.pipe(
    v.array(v.lazy(() => SnippetResultSchema)),
    v.description('Snippets that show the context around a matching search query.'),
  ),
  v.metadata({ ref: 'snippetResultArray' }),
)

export type SnippetResultArray = v.InferOutput<typeof SnippetResultArraySchema>

export const MatchedGeoLocationSchema = v.pipe(
  v.partial(
    v.object({
      lat: v.pipe(v.number(), v.description('Latitude of the matched location.')),
      lng: v.pipe(v.number(), v.description('Longitude of the matched location.')),
      distance: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Distance between the matched location and the search location (in meters).'),
      ),
    }),
  ),
  v.metadata({ ref: 'matchedGeoLocation' }),
)

export type MatchedGeoLocation = v.InferOutput<typeof MatchedGeoLocationSchema>

export const PersonalizationSchema = v.pipe(
  v.partial(
    v.object({
      filtersScore: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The score of the filters.'),
      ),
      rankingScore: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The score of the ranking.'),
      ),
      score: v.pipe(v.pipe(v.number(), v.integer()), v.description('The score of the event.')),
    }),
  ),
  v.metadata({ ref: 'personalization' }),
)

export type Personalization = v.InferOutput<typeof PersonalizationSchema>

export const RankingInfoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      filters: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Whether a filter matched the query.'),
        ),
      ),
      firstMatchedWord: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Position of the first matched word in the best matching attribute of the record.',
        ),
      ),
      geoDistance: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Distance between the geo location in the search query and the best matching geo location in the record, divided by the geo precision (in meters).',
        ),
      ),
      geoPrecision: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Precision used when computing the geo distance, in meters.'),
        ),
      ),
      matchedGeoLocation: v.optional(MatchedGeoLocationSchema),
      personalization: v.optional(PersonalizationSchema),
      nbExactWords: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of exactly matched words.'),
      ),
      nbTypos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of typos encountered when matching the record.'),
      ),
      promoted: v.optional(
        v.pipe(v.boolean(), v.description('Whether the record was promoted by a rule.')),
      ),
      proximityDistance: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Number of words between multiple matches in the query plus 1. For single word queries, `proximityDistance` is 0.',
          ),
        ),
      ),
      userScore: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Overall ranking of the record, expressed as a single integer. This attribute is internal.',
        ),
      ),
      words: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Number of matched words.'),
        ),
      ),
      promotedByReRanking: v.optional(
        v.pipe(v.boolean(), v.description('Whether the record is re-ranked.')),
      ),
    }),
    v.description("Object with detailed information about the record's ranking."),
  ),
  v.metadata({ ref: 'rankingInfo' }),
)

export type RankingInfo = v.InferOutput<typeof RankingInfoSchema>

export const DistinctSeqIDSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'distinctSeqID' }),
)

export type DistinctSeqID = v.InferOutput<typeof DistinctSeqIDSchema>

export const HitSchema = v.pipe(
  v.pipe(
    v.looseObject({
      objectID: ObjectIDSchema,
      _highlightResult: v.optional(HighlightResultMapSchema),
      _snippetResult: v.optional(SnippetResultMapSchema),
      _rankingInfo: v.optional(RankingInfoSchema),
      _distinctSeqID: v.optional(DistinctSeqIDSchema),
    }),
    v.description(
      'Search result.\n\nA hit is a record from your index, augmented with special attributes for highlighting, snippeting, and ranking.\n',
    ),
  ),
  v.metadata({ ref: 'hit' }),
)

export type Hit = v.InferOutput<typeof HitSchema>

export const QueryCategorizationTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['narrow', 'broad', 'ambiguous', 'none']),
    v.description('Classification of the query scope.'),
  ),
  v.metadata({ ref: 'queryCategorization_type' }),
)

export type QueryCategorizationType = v.InferOutput<typeof QueryCategorizationTypeSchema>

export const CategoryPredictionBinSchema = v.pipe(
  v.pipe(
    v.picklist(['certain', 'very high', 'high', 'low', 'very low']),
    v.description('Confidence level of the category prediction.'),
  ),
  v.metadata({ ref: 'categoryPrediction_bin' }),
)

export type CategoryPredictionBin = v.InferOutput<typeof CategoryPredictionBinSchema>

export const HierarchyPathEntrySchema = v.pipe(
  v.partial(
    v.object({
      facetName: v.pipe(
        v.string(),
        v.description(
          'Facet attribute name at this hierarchy level, for example, `categories.lvl0`.',
        ),
      ),
      facetValue: v.pipe(
        v.string(),
        v.description('Facet value at this level of the category hierarchy.'),
      ),
      depth: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Depth level in the category hierarchy, starting at 0.'),
      ),
    }),
  ),
  v.metadata({ ref: 'hierarchyPathEntry' }),
)

export type HierarchyPathEntry = v.InferOutput<typeof HierarchyPathEntrySchema>

export const CategoryPredictionSchema = v.pipe(
  v.partial(
    v.object({
      bin: CategoryPredictionBinSchema,
      hierarchyPath: v.pipe(
        v.array(HierarchyPathEntrySchema),
        v.description('Ordered list of category levels from root to the predicted category.'),
      ),
    }),
  ),
  v.metadata({ ref: 'categoryPrediction' }),
)

export type CategoryPrediction = v.InferOutput<typeof CategoryPredictionSchema>

export const AutoFilteringFilterEntrySchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.metadata({ ref: 'autoFilteringFilterEntry' }),
)

export type AutoFilteringFilterEntry = v.InferOutput<typeof AutoFilteringFilterEntrySchema>

export const AutoFilteringResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether automatic filtering was applied to this query.'),
        ),
        maxDepth: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum category hierarchy depth used for filtering.'),
        ),
        facetFilters: v.pipe(
          v.array(AutoFilteringFilterEntrySchema),
          v.description('Facet filters automatically applied to the query.'),
        ),
        optionalFilters: v.pipe(
          v.array(AutoFilteringFilterEntrySchema),
          v.description('Optional filters automatically applied to boost relevant categories.'),
        ),
      }),
    ),
    v.description('Result of automatic filtering applied by Query Categorization.'),
  ),
  v.metadata({ ref: 'autoFilteringResult' }),
)

export type AutoFilteringResult = v.InferOutput<typeof AutoFilteringResultSchema>

export const QueryCategorizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedQuery: v.pipe(
          v.string(),
          v.description('Processed and normalized version of the original search query.'),
        ),
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Number of times this normalized query was observed during the training window.',
          ),
        ),
        type: QueryCategorizationTypeSchema,
        categories: v.pipe(
          v.array(CategoryPredictionSchema),
          v.description('List of category predictions with confidence levels.'),
        ),
        autofiltering: AutoFilteringResultSchema,
      }),
    ),
    v.description(
      'Query Categorization prediction returned by the AI model.\nThis field is empty when the model cannot categorize the query.\nSee [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/).\n',
    ),
  ),
  v.metadata({ ref: 'queryCategorization' }),
)

export type QueryCategorization = v.InferOutput<typeof QueryCategorizationSchema>

export const ResponseExtensionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ queryCategorization: QueryCategorizationSchema })),
    v.description(
      'AI-generated metadata returned alongside search results.\nPresent when Algolia AI features such as [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) are enabled.\n',
    ),
  ),
  v.metadata({ ref: 'responseExtensions' }),
)

export type ResponseExtensions = v.InferOutput<typeof ResponseExtensionsSchema>

export const SearchHitsSchema = v.pipe(
  v.looseObject({
    hits: v.pipe(
      v.array(HitSchema),
      v.description(
        'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
      ),
    ),
    query: v.optional(QuerySchema),
    params: v.optional(
      v.pipe(
        v.string(),
        v.description('URL-encoded string of all search parameters.'),
        v.metadata({ examples: ['query=a&hitsPerPage=20'] }),
      ),
    ),
    extensions: v.optional(ResponseExtensionsSchema),
  }),
  v.metadata({ ref: 'searchHits' }),
)

export type SearchHits = v.InferOutput<typeof SearchHitsSchema>

export const SearchResponseSchema = v.pipe(
  v.intersect([BaseSearchResponseSchema, SearchPaginationSchema, SearchHitsSchema]),
  v.metadata({ ref: 'searchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const IndexNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Index name (case-sensitive).'),
    v.metadata({ examples: ['products'] }),
  ),
  v.metadata({ ref: 'indexName' }),
)

export type IndexName = v.InferOutput<typeof IndexNameSchema>

export const SearchTypeDefaultSchema = v.pipe(
  v.pipe(
    v.optional(v.literal('default'), 'default'),
    v.description(
      '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
    ),
  ),
  v.metadata({ ref: 'searchTypeDefault' }),
)

export type SearchTypeDefault = v.InferOutput<typeof SearchTypeDefaultSchema>

export const SearchExtensionsQueryCategorizationSchema = v.pipe(
  v.pipe(
    v.object({
      enableCategoriesRetrieval: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether to retrieve category predictions in the response `extensions.queryCategorization` field.',
        ),
      ),
      enableAutoFiltering: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether to automatically apply category-based filters and boosts to search results.',
        ),
      ),
    }),
    v.description(
      'Parameters for the [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) AI feature.',
    ),
  ),
  v.metadata({ ref: 'searchExtensionsQueryCategorization' }),
)

export type SearchExtensionsQueryCategorization = v.InferOutput<
  typeof SearchExtensionsQueryCategorizationSchema
>

export const SearchExtensionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ queryCategorization: SearchExtensionsQueryCategorizationSchema })),
    v.description(
      'Additional parameters for Algolia AI features.\nUsed to enable [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) and other AI-powered capabilities.\n',
    ),
  ),
  v.metadata({ ref: 'searchExtensions' }),
)

export type SearchExtensions = v.InferOutput<typeof SearchExtensionsSchema>

export const SearchForHitsOptionsSchema = v.pipe(
  v.object({
    indexName: IndexNameSchema,
    type: v.optional(SearchTypeDefaultSchema),
    extensions: v.optional(SearchExtensionsSchema),
  }),
  v.metadata({ ref: 'searchForHitsOptions' }),
)

export type SearchForHitsOptions = v.InferOutput<typeof SearchForHitsOptionsSchema>

export const SearchForHitsSchema = v.pipe(
  v.intersect([SearchParamsSchema, SearchForHitsOptionsSchema]),
  v.metadata({ ref: 'SearchForHits' }),
)

export type SearchForHits = v.InferOutput<typeof SearchForHitsSchema>

export const FacetQuerySchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description("Text to search inside the facet's values."),
    v.metadata({ examples: ['george'] }),
  ),
  v.metadata({ ref: 'facetQuery' }),
)

export type FacetQuery = v.InferOutput<typeof FacetQuerySchema>

export const MaxFacetHitsSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
    v.description(
      'Maximum number of facet values to return when [searching for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).',
    ),
  ),
  v.metadata({ ref: 'maxFacetHits' }),
)

export type MaxFacetHits = v.InferOutput<typeof MaxFacetHitsSchema>

export const SearchTypeFacetSchema = v.pipe(
  v.pipe(
    v.optional(v.literal('facet'), 'facet'),
    v.description(
      '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
    ),
  ),
  v.metadata({ ref: 'searchTypeFacet' }),
)

export type SearchTypeFacet = v.InferOutput<typeof SearchTypeFacetSchema>

export const SearchForFacetsOptionsSchema = v.pipe(
  v.object({
    facet: v.pipe(v.string(), v.description('Facet name.')),
    indexName: IndexNameSchema,
    facetQuery: v.optional(FacetQuerySchema),
    maxFacetHits: v.optional(MaxFacetHitsSchema),
    type: SearchTypeFacetSchema,
  }),
  v.metadata({ ref: 'searchForFacetsOptions' }),
)

export type SearchForFacetsOptions = v.InferOutput<typeof SearchForFacetsOptionsSchema>

export const SearchForFacetsSchema = v.pipe(
  v.intersect([SearchParamsSchema, SearchForFacetsOptionsSchema]),
  v.metadata({ ref: 'SearchForFacets' }),
)

export type SearchForFacets = v.InferOutput<typeof SearchForFacetsSchema>

export const SearchQuerySchema = v.pipe(
  v.union([SearchForHitsSchema, SearchForFacetsSchema]),
  v.metadata({ ref: 'SearchQuery' }),
)

export type SearchQuery = v.InferOutput<typeof SearchQuerySchema>

export const SearchStrategySchema = v.pipe(
  v.pipe(
    v.picklist(['none', 'stopIfEnoughMatches']),
    v.description(
      'Strategy for multiple search queries:\n\n- `none`. Run all queries.\n- `stopIfEnoughMatches`. Run the queries one by one, stopping as soon as a query matches at least the `hitsPerPage` number of results.\n',
    ),
  ),
  v.metadata({ ref: 'searchStrategy' }),
)

export type SearchStrategy = v.InferOutput<typeof SearchStrategySchema>

export const SearchForFacetValuesResponseSchema = v.pipe(
  v.strictObject({
    facetHits: v.pipe(
      v.array(
        v.strictObject({
          value: v.pipe(
            v.string(),
            v.description('Facet value.'),
            v.metadata({ examples: ['Mobile phone'] }),
          ),
          highlighted: HighlightedValueSchema,
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Number of records with this facet value. [The count may be approximated](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
            ),
          ),
        }),
      ),
      v.description('Matching facet values.'),
    ),
    exhaustiveFacetsCount: v.pipe(
      v.boolean(),
      v.description(
        'Whether the facet count is exhaustive (true) or approximate (false).\nFor more information, see [Why are my facet and hit counts not accurate](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).\n',
      ),
    ),
    processingTimeMS: v.optional(ProcessingTimeMSSchema),
  }),
  v.metadata({ ref: 'searchForFacetValuesResponse' }),
)

export type SearchForFacetValuesResponse = v.InferOutput<typeof SearchForFacetValuesResponseSchema>

export const SearchResponsePartialSchema = v.pipe(
  v.pipe(
    v.intersect([
      BaseSearchResponseSchema,
      SearchPaginationSchema,
      v.partial(
        v.looseObject({
          hits: v.pipe(
            v.array(HitSchema),
            v.description(
              'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
            ),
          ),
          query: QuerySchema,
          params: v.pipe(
            v.string(),
            v.description('URL-encoded string of all search parameters.'),
            v.metadata({ examples: ['query=a&hitsPerPage=20'] }),
          ),
          extensions: ResponseExtensionsSchema,
        }),
      ),
    ]),
    v.description(
      'Partial search response returned when the `responseFields` parameter excludes\nfields like `hits`. Contains all possible search response properties but\nnone are required, so it acts as an unconditional fallback during oneOf\ndeserialization.\n',
    ),
  ),
  v.metadata({ ref: 'searchResponsePartial' }),
)

export type SearchResponsePartial = v.InferOutput<typeof SearchResponsePartialSchema>

export const SearchResultSchema = v.pipe(
  v.union([SearchResponseSchema, SearchForFacetValuesResponseSchema, SearchResponsePartialSchema]),
  v.metadata({ ref: 'searchResult' }),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const CursorSchema = v.pipe(
  v.partial(
    v.strictObject({
      cursor: v.pipe(
        v.string(),
        v.description(
          'Cursor to get the next page of the response.\n\nThe parameter must match the value returned in the response of a previous request.\nThe last page of the response does not return a `cursor` attribute.\n',
        ),
        v.metadata({ examples: ['jMDY3M2MwM2QwMWUxMmQwYWI0ZTN'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'cursor' }),
)

export type Cursor = v.InferOutput<typeof CursorSchema>

export const BrowseParamsObjectSchema = v.pipe(
  v.intersect([SearchParamsObjectSchema, CursorSchema]),
  v.metadata({ ref: 'browseParamsObject' }),
)

export type BrowseParamsObject = v.InferOutput<typeof BrowseParamsObjectSchema>

export const BrowseParamsSchema = v.pipe(
  v.union([BrowseParamsObjectSchema, SearchParamsStringSchema]),
  v.metadata({ ref: 'browseParams' }),
)

export type BrowseParams = v.InferOutput<typeof BrowseParamsSchema>

export const BrowsePaginationSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: PageSchema,
      nbHits: NbHitsSchema,
      nbPages: NbPagesSchema,
      hitsPerPage: HitsPerPageSchema,
    }),
  ),
  v.metadata({ ref: 'BrowsePagination' }),
)

export type BrowsePagination = v.InferOutput<typeof BrowsePaginationSchema>

export const BrowseResponseSchema = v.pipe(
  v.intersect([BaseSearchResponseSchema, BrowsePaginationSchema, SearchHitsSchema, CursorSchema]),
  v.metadata({ ref: 'browseResponse' }),
)

export type BrowseResponse = v.InferOutput<typeof BrowseResponseSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Date and time when the object was created, in RFC 3339 format.'),
    v.metadata({ examples: ['2023-07-04T12:49:15Z'] }),
  ),
  v.metadata({ ref: 'createdAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const TaskIDSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      "Unique identifier of a task.\n\nA successful API response means that a task was added to a queue.\nIt might not run immediately.\nYou can check the task's progress with the [`task` operation](https://www.algolia.com/doc/rest-api/search/get-task) and this task ID.\n",
    ),
    v.metadata({ examples: [1514562690001] }),
  ),
  v.metadata({ ref: 'taskID' }),
)

export type TaskID = v.InferOutput<typeof TaskIDSchema>

export const DeletedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Date and time when the object was deleted, in RFC 3339 format.'),
    v.metadata({ examples: ['2023-06-27T14:42:38.831Z'] }),
  ),
  v.metadata({ ref: 'deletedAt' }),
)

export type DeletedAt = v.InferOutput<typeof DeletedAtSchema>

export const UpdatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Date and time when the object was updated, in RFC 3339 format.'),
    v.metadata({ examples: ['2023-07-04T12:49:15Z'] }),
  ),
  v.metadata({ ref: 'updatedAt' }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const DeleteByParamsSchema = v.pipe(
  v.partial(
    v.strictObject({
      facetFilters: FacetFiltersSchema,
      filters: FiltersSchema,
      numericFilters: NumericFiltersSchema,
      tagFilters: TagFiltersSchema,
      aroundLatLng: AroundLatLngSchema,
      aroundRadius: AroundRadiusSchema,
      insideBoundingBox: InsideBoundingBoxSchema,
      insidePolygon: InsidePolygonSchema,
    }),
  ),
  v.metadata({ ref: 'deleteByParams' }),
)

export type DeleteByParams = v.InferOutput<typeof DeleteByParamsSchema>

export const UpdatedAtResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema }),
    v.description('Response, taskID, and update timestamp.'),
  ),
  v.metadata({ ref: 'updatedAtResponse' }),
)

export type UpdatedAtResponse = v.InferOutput<typeof UpdatedAtResponseSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.picklist([
      'addObject',
      'updateObject',
      'partialUpdateObject',
      'partialUpdateObjectNoCreate',
      'deleteObject',
      'delete',
      'clear',
    ]),
    v.description(
      'Which indexing operation to perform:\n\n- `addObject`: adds records to an index.\n   Equivalent to the "Add a new record (with auto-generated object ID)" operation.\n- `updateObject`: adds or replaces records in an index.\n   Equivalent to the "Add or replace a record" operation.\n- `partialUpdateObject`: adds or updates attributes within records.\n   Equivalent to the "Add or update attributes" operation with the `createIfNoExists` parameter set to true.\n   (If a record with the specified `objectID` doesn\'t exist in the specified index, this action adds the record to the index).\n- `partialUpdateObjectNoCreate`: same as `partialUpdateObject`, but with `createIfNoExists` set to false.\n   (A record isn\'t added to the index if its `objectID` doesn\'t exist).\n- `deleteObject`: delete records from an index.\n  Equivalent to the "Delete a record" operation.\n- `delete`. Delete an index. Equivalent to the "Delete an index" operation.\n- `clear`: delete all records from an index. Equivalent to the "Delete all records from an index operation".\n',
    ),
  ),
  v.metadata({ ref: 'action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const BatchWriteParamsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      requests: v.array(
        v.strictObject({
          action: ActionSchema,
          body: v.pipe(
            v.object({}),
            v.description('Operation arguments (varies with specified `action`).'),
            v.metadata({
              examples: [
                {
                  name: 'Betty Jane McCamey',
                  company: 'Vita Foods Inc.',
                  email: 'betty@mccamey.com',
                },
              ],
            }),
          ),
        }),
      ),
    }),
    v.description('Batch parameters.'),
    v.metadata({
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
              body: {
                name: 'Gayla geimer',
                company: 'Ortman McCain Co.',
                email: 'gayla@geimer.com',
              },
            },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'batchWriteParams' }),
)

export type BatchWriteParams = v.InferOutput<typeof BatchWriteParamsSchema>

export const ObjectIDsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('Unique record identifiers.'),
    v.metadata({ examples: [['record-1', 'record-2']] }),
  ),
  v.metadata({ ref: 'objectIDs' }),
)

export type ObjectIDs = v.InferOutput<typeof ObjectIDsSchema>

export const BatchResponseSchema = v.pipe(
  v.strictObject({ taskID: TaskIDSchema, objectIDs: ObjectIDsSchema }),
  v.metadata({ ref: 'batchResponse' }),
)

export type BatchResponse = v.InferOutput<typeof BatchResponseSchema>

export const BaseIndexSettingsSchema = v.pipe(
  v.strictObject({
    attributesForFaceting: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Attributes used for [faceting](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting).\n\nFacets are attributes that let you categorize search results.\nThey can be used for filtering search results.\nBy default, no attribute is used for faceting.\nAttribute names are case-sensitive.\n\n**Modifiers**\n\n- `filterOnly("ATTRIBUTE")`.\n  Allows the attribute to be used as a filter but doesn\'t evaluate the facet values.\n\n- `searchable("ATTRIBUTE")`.\n  Allows searching for facet values.\n\n- `afterDistinct("ATTRIBUTE")`.\n  Evaluates the facet count _after_ deduplication with `distinct`.\n  This ensures accurate facet counts.\n  You can apply this modifier to searchable facets: `afterDistinct(searchable(ATTRIBUTE))`.\n',
      ),
      v.metadata({
        examples: [
          [
            'author',
            'filterOnly(isbn)',
            'searchable(edition)',
            'afterDistinct(category)',
            'afterDistinct(searchable(publisher))',
          ],
        ],
      }),
    ),
    replicas: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Creates [replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas).\n\nReplicas are copies of a primary index with the same records but different settings, synonyms, or rules.\nIf you want to offer a different ranking or sorting of your search results, you\'ll use replica indices.\nAll index operations on a primary index are automatically forwarded to its replicas.\nTo add a replica index, you must provide the complete set of replicas to this parameter.\nIf you omit a replica from this list, the replica turns into a regular, standalone index that will no longer be synced with the primary index.\n\n**Modifier**\n\n- `virtual("REPLICA")`.\n  Create a virtual replica,\n  Virtual replicas don\'t increase the number of records and are optimized for [Relevant sorting](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n',
      ),
      v.metadata({ examples: [['virtual(prod_products_price_asc)', 'dev_products_replica']] }),
    ),
    paginationLimitedTo: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(20000n),
        ),
        1000n,
      ),
      v.description(
        "Maximum number of search results that can be obtained through pagination.\n\nHigher pagination limits might slow down your search.\nFor pagination limits above 1,000, the sorting of results beyond the 1,000th hit can't be guaranteed.\n",
      ),
      v.metadata({ examples: [100] }),
    ),
    unretrievableAttributes: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        "Attributes that can't be retrieved at query time.\n\nThis can be useful if you want to use an attribute for ranking or to [restrict access](https://www.algolia.com/doc/guides/security/api-keys/how-to/user-restricted-access-to-data),\nbut don't want to include it in the search results.\nAttribute names are case-sensitive.\n",
      ),
      v.metadata({ examples: [['total_sales']] }),
    ),
    disableTypoToleranceOnWords: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Creates a list of [words which require exact matches](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#turn-off-typo-tolerance-for-certain-words).\nThis also turns off [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) for the specified words.\n',
      ),
      v.metadata({ examples: [['wheel', '1X2BCD']] }),
    ),
    attributesToTransliterate: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Attributes, for which you want to support [Japanese transliteration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#japanese-transliteration-and-type-ahead).\n\nTransliteration supports searching in any of the Japanese writing systems.\nTo support transliteration, you must set the indexing language to Japanese.\nAttribute names are case-sensitive.\n',
        ),
        v.metadata({ examples: [['name', 'description']] }),
      ),
    ),
    camelCaseAttributes: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Attributes for which to split [camel case](https://wikipedia.org/wiki/Camel_case) words.\nAttribute names are case-sensitive.\n',
      ),
      v.metadata({ examples: [['description']] }),
    ),
    decompoundedAttributes: v.pipe(
      v.optional(v.object({}), {}),
      v.description(
        'Searchable attributes to which Algolia should apply [word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/how-to/customize-segmentation) (decompounding).\nAttribute names are case-sensitive.\n\nCompound words are formed by combining two or more individual words,\nand are particularly prevalent in Germanic languages—for example, "firefighter".\nWith decompounding, the individual components are indexed separately.\n\nYou can specify different lists for different languages.\nDecompounding is supported for these languages:\nDutch (`nl`), German (`de`), Finnish (`fi`), Danish (`da`), Swedish (`sv`), and Norwegian (`no`).\nDecompounding doesn\'t work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won\'t be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n',
      ),
      v.metadata({ examples: [{ de: ['name'] }] }),
    ),
    indexLanguages: v.pipe(
      v.optional(v.array(SupportedLanguageSchema), []),
      v.description(
        "Languages for language-specific processing steps, such as word detection and dictionary settings.\n\n**Always specify an indexing language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
      ),
      v.metadata({ examples: [['ja']] }),
    ),
    disablePrefixOnAttributes: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Searchable attributes for which you want to turn off [prefix matching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/#adjust-prefix-search).\nAttribute names are case-sensitive.\n',
      ),
      v.metadata({ examples: [['sku']] }),
    ),
    allowCompressionOfIntegerArray: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether arrays with exclusively non-negative integers should be compressed for better performance.\nIf true, the compressed arrays may be reordered.\n',
      ),
    ),
    numericAttributesForFiltering: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Numeric attributes that can be used as [numerical filters](https://www.algolia.com/doc/guides/managing-results/rules/detecting-intent/how-to/applying-a-custom-filter-for-a-specific-query/#numerical-filters).\nAttribute names are case-sensitive.\n\nBy default, all numeric attributes are available as numerical filters.\nFor faster indexing, reduce the number of numeric attributes.\n\nTo turn off filtering for all numeric attributes, specify an attribute that doesn\'t exist in your index, such as `NO_NUMERIC_FILTERING`.\n\n**Modifier**\n\n- `equalOnly("ATTRIBUTE")`.\n  Support only filtering based on equality comparisons `=` and `!=`.\n',
      ),
      v.metadata({ examples: [['equalOnly(quantity)', 'popularity']] }),
    ),
    separatorsToIndex: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Control which non-alphanumeric characters are indexed.\n\nBy default, Algolia ignores [non-alphanumeric characters](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes/#handling-non-alphanumeric-characters) like hyphen (`-`), plus (`+`), and parentheses (`(`,`)`).\nTo include such characters, define them with `separatorsToIndex`.\n\nSeparators are all non-letter characters except spaces and currency characters, such as $€£¥.\n\nWith `separatorsToIndex`, Algolia treats separator characters as separate words.\nFor example, in a search for "Disney+", Algolia considers "Disney" and "+" as two separate words.\n',
      ),
      v.metadata({ examples: ['+#'] }),
    ),
    searchableAttributes: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Attributes used for searching. Attribute names are case-sensitive.\n\nBy default, all attributes are searchable and the [Attribute](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#attribute) ranking criterion is turned off.\nWith a non-empty list, Algolia only returns results with matches in the selected attributes.\nIn addition, the Attribute ranking criterion is turned on: matches in attributes that are higher in the list of `searchableAttributes` rank first.\nTo make matches in two attributes rank equally, include them in a comma-separated string, such as `"title,alternate_title"`.\nAttributes with the same priority are always unordered.\n\nFor more information, see [Searchable attributes](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/setting-searchable-attributes).\n\n**Modifier**\n\n- `unordered("ATTRIBUTE")`.\n  Ignore the position of a match within the attribute.\n\nWithout a modifier, matches at the beginning of an attribute rank higher than matches at the end.\n',
      ),
      v.metadata({
        examples: [['title,alternative_title', 'author', 'unordered(text)', 'emails.personal']],
      }),
    ),
    userData: v.optional(UserDataSchema),
    customNormalization: v.optional(
      v.pipe(
        v.record(v.string(), v.record(v.string(), v.string())),
        v.description(
          "Characters and their normalized replacements.\nThis overrides Algolia's default [normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization).\n",
        ),
        v.metadata({ examples: [{ default: { ä: 'ae', ü: 'ue' } }] }),
      ),
    ),
    attributeForDistinct: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Attribute that should be used to establish groups of results.\nAttribute names are case-sensitive.\n\nAll records with the same value for this attribute are considered a group.\nYou can combine `attributeForDistinct` with the `distinct` search parameter to control\nhow many items per group are included in the search results.\n\nIf you want to use the same attribute also for faceting, use the `afterDistinct` modifier of the `attributesForFaceting` setting.\nThis applies faceting _after_ deduplication, which will result in accurate facet counts.\n',
        ),
        v.metadata({ examples: ['url'] }),
      ),
    ),
    maxFacetHits: v.optional(MaxFacetHitsSchema),
    keepDiacriticsOnCharacters: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Characters for which diacritics should be preserved.\n\nBy default, Algolia removes diacritics from letters.\nFor example, `é` becomes `e`. If this causes issues in your search,\nyou can specify characters that should keep their diacritics.\n',
      ),
      v.metadata({ examples: ['øé'] }),
    ),
    customRanking: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'Attributes to use as [custom ranking](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking).\nAttribute names are case-sensitive.\n\nThe custom ranking attributes decide which items are shown first if the other ranking criteria are equal.\n\nRecords with missing values for your selected custom ranking attributes are always sorted last.\nBoolean attributes are sorted based on their alphabetical order.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nIf you use two or more custom ranking attributes,\n[reduce the precision](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking/how-to/controlling-custom-ranking-metrics-precision) of your first attributes,\nor the other attributes will never be applied.\n',
      ),
      v.metadata({ examples: [['desc(popularity)', 'asc(price)']] }),
    ),
  }),
  v.metadata({ ref: 'baseIndexSettings' }),
)

export type BaseIndexSettings = v.InferOutput<typeof BaseIndexSettingsSchema>

export const IndexSettingsSchema = v.pipe(
  v.pipe(
    v.intersect([BaseIndexSettingsSchema, IndexSettingsAsSearchParamsSchema]),
    v.description('Index settings.'),
  ),
  v.metadata({ ref: 'indexSettings' }),
)

export type IndexSettings = v.InferOutput<typeof IndexSettingsSchema>

export const WithPrimarySchema = v.pipe(
  v.partial(
    v.strictObject({
      primary: v.pipe(
        v.string(),
        v.description('Replica indices only: the name of the primary index for this replica.\n'),
      ),
    }),
  ),
  v.metadata({ ref: 'WithPrimary' }),
)

export type WithPrimary = v.InferOutput<typeof WithPrimarySchema>

export const SettingsResponseSchema = v.pipe(
  v.intersect([IndexSettingsSchema, WithPrimarySchema]),
  v.metadata({ ref: 'settingsResponse' }),
)

export type SettingsResponse = v.InferOutput<typeof SettingsResponseSchema>

export const SynonymTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'synonym',
      'onewaysynonym',
      'altcorrection1',
      'altcorrection2',
      'placeholder',
      'oneWaySynonym',
      'altCorrection1',
      'altCorrection2',
    ]),
    v.description('Synonym type.'),
    v.metadata({ examples: ['onewaysynonym'] }),
  ),
  v.metadata({ ref: 'SynonymType' }),
)

export type SynonymType = v.InferOutput<typeof SynonymTypeSchema>

export const SynonymHitSchema = v.pipe(
  v.pipe(
    v.strictObject({
      objectID: v.pipe(
        v.string(),
        v.description('Unique identifier of a synonym object.'),
        v.metadata({ examples: ['synonymID'] }),
      ),
      type: SynonymTypeSchema,
      synonyms: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Words or phrases considered equivalent.'),
          v.metadata({ examples: [['vehicle', 'auto']] }),
        ),
      ),
      input: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
          ),
          v.metadata({ examples: ['car'] }),
        ),
      ),
      word: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
          ),
          v.metadata({ examples: ['car'] }),
        ),
      ),
      corrections: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Words to be matched in records.'),
          v.metadata({ examples: [['vehicle', 'auto']] }),
        ),
      ),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
          ),
          v.metadata({ examples: ['<Street>'] }),
        ),
      ),
      replacements: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
          ),
          v.metadata({ examples: [['street', 'st']] }),
        ),
      ),
    }),
    v.description('Synonym object.'),
  ),
  v.metadata({ ref: 'synonymHit' }),
)

export type SynonymHit = v.InferOutput<typeof SynonymHitSchema>

export const IdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Unique identifier of a synonym object.'),
    v.metadata({ examples: ['12'] }),
  ),
  v.metadata({ ref: 'id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const SynonymHitsSchema = v.pipe(
  v.pipe(v.array(SynonymHitSchema), v.description('Matching synonyms.')),
  v.metadata({ ref: 'synonymHits' }),
)

export type SynonymHits = v.InferOutput<typeof SynonymHitsSchema>

export const SearchSynonymsResponseSchema = v.pipe(
  v.looseObject({ hits: SynonymHitsSchema, nbHits: NbHitsSchema }),
  v.metadata({ ref: 'searchSynonymsResponse' }),
)

export type SearchSynonymsResponse = v.InferOutput<typeof SearchSynonymsResponseSchema>

export const KeyStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('API key.'),
    v.metadata({ examples: ['13ad45b4d0a2f6ea65ecbddf6aa260f2'] }),
  ),
  v.metadata({ ref: 'keyString' }),
)

export type KeyString = v.InferOutput<typeof KeyStringSchema>

export const CreatedAtTimestampSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Timestamp when the object was created, in milliseconds since the Unix epoch.'),
    v.metadata({ examples: [1656345570000] }),
  ),
  v.metadata({ ref: 'createdAtTimestamp' }),
)

export type CreatedAtTimestamp = v.InferOutput<typeof CreatedAtTimestampSchema>

export const BaseGetApiKeyResponseSchema = v.pipe(
  v.strictObject({ value: KeyStringSchema, createdAt: CreatedAtTimestampSchema }),
  v.metadata({ ref: 'baseGetApiKeyResponse' }),
)

export type BaseGetApiKeyResponse = v.InferOutput<typeof BaseGetApiKeyResponseSchema>

export const AclSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Access control list permissions.'),
  ),
  v.metadata({ ref: 'acl' }),
)

export type Acl = v.InferOutput<typeof AclSchema>

export const ApiKeySchema = v.pipe(
  v.pipe(
    v.strictObject({
      acl: v.pipe(
        v.optional(v.array(AclSchema), []),
        v.description(
          "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
        ),
        v.metadata({ examples: [['search', 'addObject']] }),
      ),
      description: v.pipe(
        v.optional(v.string(), ''),
        v.description('Description of an API key to help you identify this API key.'),
        v.metadata({ examples: ['Used for indexing by the CLI'] }),
      ),
      indexes: v.pipe(
        v.optional(v.array(v.string()), []),
        v.description(
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        ),
        v.metadata({ examples: [['dev_*', 'prod_en_products']] }),
      ),
      maxHitsPerQuery: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description(
          'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
        ),
      ),
      maxQueriesPerIPPerHour: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description(
          "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
        ),
      ),
      queryParameters: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
        ),
        v.metadata({ examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'] }),
      ),
      referers: v.pipe(
        v.optional(v.array(v.string()), []),
        v.description(
          'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
        ),
        v.metadata({ examples: [['*algolia.com*']] }),
      ),
      validity: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description(
          "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
        ),
        v.metadata({ examples: [86400] }),
      ),
    }),
    v.description('API key object.'),
  ),
  v.metadata({ ref: 'apiKey' }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const GetApiKeyResponseSchema = v.pipe(
  v.intersect([BaseGetApiKeyResponseSchema, ApiKeySchema]),
  v.metadata({ ref: 'getApiKeyResponse' }),
)

export type GetApiKeyResponse = v.InferOutput<typeof GetApiKeyResponseSchema>

export const AddApiKeyResponseSchema = v.pipe(
  v.strictObject({ key: KeyStringSchema, createdAt: CreatedAtSchema }),
  v.metadata({ ref: 'addApiKeyResponse' }),
)

export type AddApiKeyResponse = v.InferOutput<typeof AddApiKeyResponseSchema>

export const RuleIDSchema = v.pipe(
  v.pipe(v.string(), v.description('Unique identifier of a rule object.')),
  v.metadata({ ref: 'ruleID' }),
)

export type RuleID = v.InferOutput<typeof RuleIDSchema>

export const AnchoringSchema = v.pipe(
  v.pipe(
    v.picklist(['is', 'startsWith', 'endsWith', 'contains']),
    v.description(
      'Which part of the search query the pattern should match:\n\n- `startsWith`. The pattern must match the beginning of the query.\n- `endsWith`. The pattern must match the end of the query.\n- `is`. The pattern must match the query exactly.\n- `contains`. The pattern must match anywhere in the query.\n\nEmpty queries are only allowed as patterns with `anchoring: is`.\n',
    ),
  ),
  v.metadata({ ref: 'anchoring' }),
)

export type Anchoring = v.InferOutput<typeof AnchoringSchema>

export const ContextSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[A-Za-z0-9_-]+/)),
    v.description(
      'An additional restriction that only triggers the rule, when the search has the same value as `ruleContexts` parameter.\nFor example, if `context: mobile`, the rule is only triggered when the search request has a matching `ruleContexts: mobile`.\nA rule context must only contain alphanumeric characters.\n',
    ),
    v.metadata({ examples: ['mobile'] }),
  ),
  v.metadata({ ref: 'context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const ConditionSchema = v.pipe(
  v.strictObject({
    pattern: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Query pattern that triggers the rule.\n\nYou can use either a literal string, or a special pattern `{facet:ATTRIBUTE}`, where `ATTRIBUTE` is a facet name.\nThe rule is triggered if the query matches the literal string or a value of the specified facet.\nFor example, with `pattern: {facet:genre}`, the rule is triggered when users search for a genre, such as "comedy".\n',
        ),
        v.metadata({ examples: ['{facet:genre}'] }),
      ),
    ),
    anchoring: v.optional(AnchoringSchema),
    alternatives: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the pattern should match plurals, synonyms, and typos.'),
    ),
    context: v.optional(ContextSchema),
    filters: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Filters that trigger the rule.\n\nYou can add filters using the syntax `facet:value` so that the rule is triggered, when the specific filter is selected.\nYou can use `filters` on its own or combine it with the `pattern` parameter.\nYou can't combine multiple filters with `OR` and you can't use numeric filters.\n",
        ),
        v.metadata({ examples: ['genre:comedy'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const EditTypeSchema = v.pipe(
  v.pipe(v.picklist(['remove', 'replace']), v.description('Type of edit.')),
  v.metadata({ ref: 'editType' }),
)

export type EditType = v.InferOutput<typeof EditTypeSchema>

export const EditSchema = v.pipe(
  v.partial(
    v.strictObject({
      type: EditTypeSchema,
      delete: v.pipe(
        v.string(),
        v.description('Text or patterns to remove from the query string.'),
      ),
      insert: v.pipe(
        v.string(),
        v.description('Text to be added in place of the deleted text inside the query string.'),
      ),
    }),
  ),
  v.metadata({ ref: 'edit' }),
)

export type Edit = v.InferOutput<typeof EditSchema>

export const ConsequenceQueryObjectSchema = v.pipe(
  v.partial(
    v.strictObject({
      remove: v.pipe(v.array(v.string()), v.description('Words to remove from the search query.')),
      edits: v.pipe(v.array(EditSchema), v.description('Changes to make to the search query.')),
    }),
  ),
  v.metadata({ ref: 'consequenceQueryObject' }),
)

export type ConsequenceQueryObject = v.InferOutput<typeof ConsequenceQueryObjectSchema>

export const ConsequenceQuerySchema = v.pipe(
  v.pipe(
    v.union([ConsequenceQueryObjectSchema, v.string()]),
    v.description(
      'Replace or edit the search query.\n\nIf `consequenceQuery` is a string, the entire search query is replaced with that string.\nIf `consequenceQuery` is an object, it describes incremental edits made to the query.\n',
    ),
  ),
  v.metadata({ ref: 'consequenceQuery' }),
)

export type ConsequenceQuery = v.InferOutput<typeof ConsequenceQuerySchema>

export const AutomaticFacetFilterSchema = v.pipe(
  v.pipe(
    v.strictObject({
      facet: v.pipe(
        v.string(),
        v.description(
          'Facet name to be applied as filter.\nThe name must match placeholders in the `pattern` parameter.\nFor example, with `pattern: {facet:genre}`, `automaticFacetFilters` must be `genre`.\n',
        ),
      ),
      score: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description('Filter scores to give different weights to individual filters.'),
      ),
      disjunctive: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the filter is disjunctive or conjunctive.\n\nIf true the filter has multiple matches, multiple occurrences are combined with the logical `OR` operation.\nIf false, multiple occurrences are combined with the logical `AND` operation.\n',
        ),
      ),
    }),
    v.description('Filter or optional filter to be applied to the search.'),
  ),
  v.metadata({ ref: 'automaticFacetFilter' }),
)

export type AutomaticFacetFilter = v.InferOutput<typeof AutomaticFacetFilterSchema>

export const AutomaticFacetFiltersSchema = v.pipe(
  v.pipe(
    v.union([v.array(AutomaticFacetFilterSchema), v.array(v.string())]),
    v.description(
      'Filter to be applied to the search.\n\nYou can use this to respond to search queries that match a facet value.\nFor example, if users search for "comedy", which matches a facet value of the "genre" facet,\nyou can filter the results to show the top-ranked comedy movies.\n',
    ),
  ),
  v.metadata({ ref: 'automaticFacetFilters' }),
)

export type AutomaticFacetFilters = v.InferOutput<typeof AutomaticFacetFiltersSchema>

export const ParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        query: ConsequenceQuerySchema,
        automaticFacetFilters: AutomaticFacetFiltersSchema,
        automaticOptionalFacetFilters: AutomaticFacetFiltersSchema,
        renderingContent: RenderingContentSchema,
      }),
    ),
    v.description(
      'Parameters to apply to this search.\n\nYou can use all search parameters, plus special `automaticFacetFilters`, `automaticOptionalFacetFilters`, and `query`.\n',
    ),
  ),
  v.metadata({ ref: 'params' }),
)

export type Params = v.InferOutput<typeof ParamsSchema>

export const ConsequenceParamsSchema = v.pipe(
  v.intersect([
    BaseSearchParamsWithoutQuerySchema,
    IndexSettingsAsSearchParamsSchema,
    ParamsSchema,
    SearchParamsAllowReRankingSchema,
  ]),
  v.metadata({ ref: 'consequenceParams' }),
)

export type ConsequenceParams = v.InferOutput<typeof ConsequenceParamsSchema>

export const PromotePositionSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Position in the search results where you want to show the promoted records.'),
    v.metadata({ examples: [0] }),
  ),
  v.metadata({ ref: 'promotePosition' }),
)

export type PromotePosition = v.InferOutput<typeof PromotePositionSchema>

export const PromoteObjectIDsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      objectIDs: v.pipe(
        v.pipe(v.array(ObjectIDSchema), v.maxLength(100)),
        v.description(
          'Object IDs of the records you want to promote.\n\nThe records are placed as a group at the `position`.\nFor example, if you want to promote four records to position `0`,\nthey will be the first four search results.\n',
        ),
      ),
      position: PromotePositionSchema,
    }),
    v.description('Records to promote.'),
  ),
  v.metadata({ ref: 'promoteObjectIDs' }),
)

export type PromoteObjectIDs = v.InferOutput<typeof PromoteObjectIDsSchema>

export const PromoteObjectIDSchema = v.pipe(
  v.pipe(
    v.strictObject({ objectID: ObjectIDSchema, position: PromotePositionSchema }),
    v.description('Record to promote.'),
  ),
  v.metadata({ ref: 'promoteObjectID' }),
)

export type PromoteObjectID = v.InferOutput<typeof PromoteObjectIDSchema>

export const PromoteSchema = v.pipe(
  v.union([PromoteObjectIDsSchema, PromoteObjectIDSchema]),
  v.metadata({ ref: 'promote' }),
)

export type Promote = v.InferOutput<typeof PromoteSchema>

export const ConsequenceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      params: v.optional(ConsequenceParamsSchema),
      promote: v.optional(
        v.pipe(
          v.pipe(v.array(PromoteSchema), v.maxLength(300)),
          v.description(
            'Records you want to pin to a specific position in the search results.\n\nYou can promote up to 300 records, either individually, or as groups of up to 100 records each.\n',
          ),
        ),
      ),
      filterPromotes: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Determines whether promoted records must also match active filters for the consequence to apply.\n\nThis ensures user-applied filters take priority and irrelevant matches aren\'t shown.\nFor example, if you promote a record with `color: red` but the user filters for `color: blue`,\nthe "red" record won\'t be shown.\n\n> In the Algolia dashboard, when you use the **Pin an item** consequence, `filterPromotes` appears as the checkbox: **Pinned items must match active filters to be displayed.** For examples, see [Promote results with rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits/#promote-results-matching-active-filters).\n',
        ),
      ),
      hide: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.strictObject({ objectID: ObjectIDSchema }),
                v.description('Object ID of the record to hide.'),
              ),
            ),
            v.maxLength(50),
          ),
          v.description('Records you want to hide from the search results.'),
        ),
      ),
      redirect: v.optional(
        v.pipe(
          v.strictObject({
            indexName: v.pipe(
              v.string(),
              v.description('Name of the virtual replica index to redirect searches to.'),
            ),
          }),
          v.description(
            'Redirect to a virtual replica index.\n\nThis consequence is only valid for rules with `scope: redirect`.\n',
          ),
        ),
      ),
      userData: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            "A JSON object with custom data that will be appended to the `userData` array in the response.\nThis object isn't interpreted by the API and is limited to 1&nbsp;kB of minified JSON.\n",
          ),
          v.metadata({
            examples: [{ settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' }],
          }),
        ),
      ),
    }),
    v.description(
      'Effect of the rule.\n\nFor more information, see [Consequences](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#consequences).\n',
    ),
  ),
  v.metadata({ ref: 'consequence' }),
)

export type Consequence = v.InferOutput<typeof ConsequenceSchema>

export const TimeRangeSchema = v.pipe(
  v.partial(
    v.strictObject({
      from: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Timestamp when the rule should start to be active, measured in seconds since the Unix epoch.',
        ),
      ),
      until: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Timestamp when the rule should stop to be active, measured in seconds since the Unix epoch.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'timeRange' }),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const RuleSchema = v.pipe(
  v.pipe(
    v.strictObject({
      objectID: RuleIDSchema,
      conditions: v.optional(
        v.pipe(
          v.pipe(v.array(ConditionSchema), v.minLength(0), v.maxLength(25)),
          v.description(
            "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
          ),
        ),
      ),
      consequence: ConsequenceSchema,
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Description of the rule's purpose to help you distinguish between different rules.",
          ),
          v.metadata({ examples: ['Display a promotional banner'] }),
        ),
      ),
      enabled: v.pipe(v.optional(v.boolean(), true), v.description('Whether the rule is active.')),
      validity: v.optional(
        v.pipe(v.array(TimeRangeSchema), v.description('Time periods when the rule is active.')),
      ),
      tags: v.optional(v.array(v.string())),
      scope: v.optional(v.string()),
      condition: v.optional(
        v.pipe(
          ConditionSchema,
          v.description(
            'Legacy field for a single condition. This field is maintained for backward compatibility \nwith older rules but should not be used in new implementations.\n',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
    v.description('Rule object.'),
  ),
  v.metadata({ ref: 'rule' }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const ParametersQuerySchema = v.pipe(
  v.pipe(v.optional(v.string(), ''), v.description('Search query for rules.')),
  v.metadata({ ref: 'parameters_query' }),
)

export type ParametersQuery = v.InferOutput<typeof ParametersQuerySchema>

export const ParametersPageSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description(
      'Requested page of the API response.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
    ),
  ),
  v.metadata({ ref: 'parameters_page' }),
)

export type ParametersPage = v.InferOutput<typeof ParametersPageSchema>

export const ParametersHitsPerPageSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 20),
    v.description(
      'Maximum number of hits per page.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
    ),
  ),
  v.metadata({ ref: 'parameters_hitsPerPage' }),
)

export type ParametersHitsPerPage = v.InferOutput<typeof ParametersHitsPerPageSchema>

export const DictionaryTypeSchema = v.pipe(
  v.picklist(['plurals', 'stopwords', 'compounds']),
  v.metadata({ ref: 'dictionaryType' }),
)

export type DictionaryType = v.InferOutput<typeof DictionaryTypeSchema>

export const DictionaryActionSchema = v.pipe(
  v.pipe(v.picklist(['addEntry', 'deleteEntry']), v.description('Actions to perform.')),
  v.metadata({ ref: 'dictionaryAction' }),
)

export type DictionaryAction = v.InferOutput<typeof DictionaryActionSchema>

export const DictionaryEntryStateSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['enabled', 'disabled']), 'enabled'),
    v.description('Whether a dictionary entry is active.'),
  ),
  v.metadata({ ref: 'dictionaryEntryState' }),
)

export type DictionaryEntryState = v.InferOutput<typeof DictionaryEntryStateSchema>

export const DictionaryEntryTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['custom', 'standard']),
    v.description(
      'Whether a dictionary entry is provided by Algolia (standard), or has been added by you (custom).',
    ),
  ),
  v.metadata({ ref: 'dictionaryEntryType' }),
)

export type DictionaryEntryType = v.InferOutput<typeof DictionaryEntryTypeSchema>

export const DictionaryEntrySchema = v.pipe(
  v.pipe(
    v.looseObject({
      objectID: v.pipe(
        v.string(),
        v.description('Unique identifier for the dictionary entry.'),
        v.metadata({ examples: ['828afd405e1f4fe950b6b98c2c43c032'] }),
      ),
      language: v.optional(SupportedLanguageSchema),
      word: v.optional(
        v.pipe(
          v.string(),
          v.description('Matching dictionary word for `stopwords` and `compounds` dictionaries.'),
          v.metadata({ examples: ['the'] }),
        ),
      ),
      words: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Matching words in the `plurals` dictionary including declensions.'),
          v.metadata({ examples: [['cheval', 'cheveaux']] }),
        ),
      ),
      decomposition: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Invividual components of a compound word in the `compounds` dictionary.'),
          v.metadata({ examples: [['kopf', 'schmerz', 'tablette']] }),
        ),
      ),
      state: v.optional(DictionaryEntryStateSchema),
      type: v.optional(DictionaryEntryTypeSchema),
    }),
    v.description('Dictionary entry.'),
  ),
  v.metadata({ ref: 'dictionaryEntry' }),
)

export type DictionaryEntry = v.InferOutput<typeof DictionaryEntrySchema>

export const SearchDictionaryEntriesResponseSchema = v.pipe(
  v.strictObject({
    hits: v.pipe(
      v.array(DictionaryEntrySchema),
      v.description('Dictionary entries matching the search criteria.'),
    ),
    page: ParametersPageSchema,
    nbHits: NbHitsSchema,
    nbPages: NbPagesSchema,
  }),
  v.metadata({ ref: 'searchDictionaryEntriesResponse' }),
)

export type SearchDictionaryEntriesResponse = v.InferOutput<
  typeof SearchDictionaryEntriesResponseSchema
>

export const StandardEntrySchema = v.pipe(
  v.union([
    v.pipe(
      v.record(v.string(), v.boolean()),
      v.description('Key-value pair of a language ISO code and a boolean value.'),
      v.metadata({ examples: [{ fr: false }] }),
    ),
    v.null(),
  ]),
  v.metadata({ ref: 'standardEntry' }),
)

export type StandardEntry = v.InferOutput<typeof StandardEntrySchema>

export const StandardEntriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        plurals: v.pipe(
          StandardEntrySchema,
          v.description(
            'Not supported. The API rejects this property with HTTP 400.\nYou cannot turn off the built-in plurals dictionary.\n',
          ),
          v.metadata({ deprecated: true }),
        ),
        stopwords: StandardEntrySchema,
        compounds: v.pipe(
          StandardEntrySchema,
          v.description(
            'Not supported. The API rejects this property with HTTP 400.\nYou cannot turn off the built-in compounds dictionary.\n',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    v.description(
      'Turn off the built-in Algolia stop words for specific languages.\nOnly `stopwords` is supported.\nThe keys of the `stopwords` object are [language ISO codes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages) of languages with a built-in stop-word dictionary.\n',
    ),
  ),
  v.metadata({ ref: 'standardEntries' }),
)

export type StandardEntries = v.InferOutput<typeof StandardEntriesSchema>

export const DictionaryLanguageSchema = v.pipe(
  v.union([
    v.pipe(
      v.partial(
        v.strictObject({
          nbCustomEntries: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of custom dictionary entries.'),
          ),
        }),
      ),
      v.description(
        "Dictionary type. If `null`, this dictionary type isn't supported for the language.",
      ),
    ),
    v.null(),
  ]),
  v.metadata({ ref: 'dictionaryLanguage' }),
)

export type DictionaryLanguage = v.InferOutput<typeof DictionaryLanguageSchema>

export const LanguagesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      plurals: DictionaryLanguageSchema,
      stopwords: DictionaryLanguageSchema,
      compounds: DictionaryLanguageSchema,
    }),
    v.description('Dictionary language.'),
  ),
  v.metadata({ ref: 'languages' }),
)

export type Languages = v.InferOutput<typeof LanguagesSchema>

export const UserIDSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9 \-*.]+$/)),
    v.description('Unique identifier of the user who makes the search request.'),
    v.metadata({ examples: ['user1'] }),
  ),
  v.metadata({ ref: 'userID' }),
)

export type UserID = v.InferOutput<typeof UserIDSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.object({
      userID: UserIDSchema,
      clusterName: v.pipe(
        v.string(),
        v.description('Cluster to which the user is assigned.'),
        v.metadata({ examples: ['c1-test'] }),
      ),
      nbRecords: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of records belonging to the user.'),
        v.metadata({ examples: [42] }),
      ),
      dataSize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Data size used by the user.'),
        v.metadata({ examples: [0] }),
      ),
    }),
    v.description('Unique user ID.'),
  ),
  v.metadata({ ref: 'userId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const ClusterNameSchema = v.pipe(
  v.pipe(v.string(), v.description('Cluster name.'), v.metadata({ examples: ['c11-test'] })),
  v.metadata({ ref: 'clusterName' }),
)

export type ClusterName = v.InferOutput<typeof ClusterNameSchema>

export const NbRecordsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of records in the cluster.'),
    v.metadata({ examples: [3] }),
  ),
  v.metadata({ ref: 'nbRecords' }),
)

export type NbRecords = v.InferOutput<typeof NbRecordsSchema>

export const DataSizeSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Data size taken by all the users assigned to the cluster.'),
    v.metadata({ examples: [481] }),
  ),
  v.metadata({ ref: 'dataSize' }),
)

export type DataSize = v.InferOutput<typeof DataSizeSchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.object({
      source: v.pipe(
        v.string(),
        v.description('IP address range of the source.'),
        v.metadata({ examples: ['10.0.0.1/32'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Source description.'),
          v.metadata({ examples: ['Server subnet'] }),
        ),
      ),
    }),
    v.description('Source.'),
  ),
  v.metadata({ ref: 'source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const SourcesSchema = v.pipe(
  v.pipe(v.array(SourceSchema), v.description('Sources.')),
  v.metadata({ ref: 'sources' }),
)

export type Sources = v.InferOutput<typeof SourcesSchema>

export const LogTypeSchema = v.pipe(
  v.optional(v.picklist(['all', 'query', 'build', 'error']), 'all'),
  v.metadata({ ref: 'logType' }),
)

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const TaskStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['published', 'notPublished']),
    v.description('Task status, `published` if the task is completed, `notPublished` otherwise.'),
  ),
  v.metadata({ ref: 'taskStatus' }),
)

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const GetTaskResponseSchema = v.pipe(
  v.strictObject({
    status: TaskStatusSchema,
    pendingTask: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Indicates whether the index has pending tasks. This value is deprecated and always `false`. Don't use it.",
      ),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.metadata({ ref: 'GetTaskResponse' }),
)

export type GetTaskResponse = v.InferOutput<typeof GetTaskResponseSchema>

export const OperationTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['move', 'copy']),
    v.description('Operation to perform on the index.'),
    v.metadata({ examples: ['copy'] }),
  ),
  v.metadata({ ref: 'operationType' }),
)

export type OperationType = v.InferOutput<typeof OperationTypeSchema>

export const ScopeTypeSchema = v.pipe(
  v.picklist(['settings', 'synonyms', 'rules']),
  v.metadata({ ref: 'scopeType' }),
)

export type ScopeType = v.InferOutput<typeof ScopeTypeSchema>

export const FetchedIndexAbTestTargetSchema = v.pipe(
  v.pipe(
    v.object({
      indexName: v.pipe(
        v.string(),
        v.description('Index name to match. Use `*` to target the entire application.'),
        v.metadata({ examples: ['movies'] }),
      ),
    }),
    v.description('A/B test target criteria. Only present for v2 and later tests.'),
  ),
  v.metadata({ ref: 'fetchedIndexAbTestTarget' }),
)

export type FetchedIndexAbTestTarget = v.InferOutput<typeof FetchedIndexAbTestTargetSchema>

export const FetchedIndexAbTestVariantSchema = v.pipe(
  v.pipe(
    v.object({
      indexName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Index name of the variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
          ),
          v.metadata({ examples: ['movies'] }),
        ),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Percentage of search traffic routed to this variant.'),
        v.metadata({ examples: [50] }),
      ),
      customSearchParameters: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL-encoded custom search parameters applied to this variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
          ),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.any(),
          v.description(
            "Type-specific configuration. Only present for v2 and later tests. Shape depends on the parent A/B test's `type`.",
          ),
        ),
      ),
    }),
    v.description('A/B test variant for an index.'),
  ),
  v.metadata({ ref: 'fetchedIndexAbTestVariant' }),
)

export type FetchedIndexAbTestVariant = v.InferOutput<typeof FetchedIndexAbTestVariantSchema>

export const FetchedIndexAbTestSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A/B test ID.'),
        v.metadata({ examples: [12345] }),
      ),
      version: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A/B test schema version. Only present for v2 and later tests.'),
          v.metadata({ examples: [2] }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A/B test type. Only present for v2 and later tests. Currently always `index-configuration`.',
          ),
          v.metadata({ examples: ['index-configuration'] }),
        ),
      ),
      target: v.optional(FetchedIndexAbTestTargetSchema),
      variants: v.pipe(
        v.array(FetchedIndexAbTestVariantSchema),
        v.description('A/B test variants.'),
      ),
    }),
    v.description('A/B test metadata. Only present if the index is part of an active A/B test.'),
  ),
  v.metadata({ ref: 'fetchedIndexAbTest' }),
)

export type FetchedIndexAbTest = v.InferOutput<typeof FetchedIndexAbTestSchema>

export const FetchedIndexSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.description('Index name.'), v.metadata({ examples: ['movies'] })),
    createdAt: v.pipe(
      v.string(),
      v.description('Index creation date. An empty string means that the index has no records.'),
      v.metadata({ examples: ['2022-09-19T16:36:44.471Z'] }),
    ),
    updatedAt: UpdatedAtSchema,
    entries: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of records contained in the index.'),
      v.metadata({ examples: [100] }),
    ),
    dataSize: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of bytes of the index in minified format.'),
      v.metadata({ examples: [48450] }),
    ),
    fileSize: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of bytes of the index binary file.'),
      v.metadata({ examples: [112927] }),
    ),
    lastBuildTimeS: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Last build time.'),
      v.metadata({ examples: [3] }),
    ),
    numberOfPendingTasks: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description(
        'Number of pending indexing operations. This value is deprecated and should not be used.',
      ),
    ),
    pendingTask: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'A boolean which says whether the index has pending tasks. This value is deprecated and should not be used.',
      ),
    ),
    primary: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Only present if the index is a replica. Contains the name of the related primary index.',
        ),
        v.metadata({ examples: ['T02'] }),
      ),
    ),
    replicas: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Only present if the index is a primary index with replicas. Contains the names of all linked replicas.',
        ),
        v.metadata({ examples: [['T02_push', 'T2replica']] }),
      ),
    ),
    virtual: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Only present if the index is a [virtual replica](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-an-index-alphabetically/#virtual-replicas).',
        ),
      ),
    ),
    abTest: v.optional(FetchedIndexAbTestSchema),
    sourceABTest: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name of the index that owns the A/B test configuration. Only present when this index participates in an A/B test configured on another index.',
        ),
        v.metadata({ examples: ['movies_dev_a'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'fetchedIndex' }),
)

export type FetchedIndex = v.InferOutput<typeof FetchedIndexSchema>

export const ListIndicesResponseSchema = v.pipe(
  v.strictObject({
    items: v.pipe(
      v.array(FetchedIndexSchema),
      v.description('All indices in your Algolia application.'),
    ),
    nbPages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of pages.'),
        v.metadata({ examples: [100] }),
      ),
    ),
  }),
  v.metadata({ ref: 'listIndicesResponse' }),
)

export type ListIndicesResponse = v.InferOutput<typeof ListIndicesResponseSchema>

export const ApiKeyOperationSchema = v.pipe(
  v.picklist(['add', 'delete', 'update']),
  v.metadata({ ref: 'apiKeyOperation' }),
)

export type ApiKeyOperation = v.InferOutput<typeof ApiKeyOperationSchema>

export const SecuredApiKeyRestrictionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      searchParams: SearchParamsObjectSchema,
      filters: v.pipe(
        v.string(),
        v.description(
          'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
        ),
      ),
      validUntil: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
        ),
      ),
      restrictIndices: v.pipe(
        v.array(v.string()),
        v.description(
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        ),
      ),
      restrictSources: v.pipe(
        v.string(),
        v.description(
          'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
        ),
        v.metadata({ examples: ['192.168.1.0/24'] }),
      ),
      userToken: v.pipe(
        v.string(),
        v.description(
          'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'securedApiKeyRestrictions' }),
)

export type SecuredApiKeyRestrictions = v.InferOutput<typeof SecuredApiKeyRestrictionsSchema>

export const ReplaceAllObjectsResponseSchema = v.pipe(
  v.strictObject({
    copyOperationResponse: v.pipe(
      UpdatedAtResponseSchema,
      v.description('The response of the `operationIndex` request for the `copy` operation.'),
    ),
    batchResponses: v.pipe(
      v.array(BatchResponseSchema),
      v.description('The response of the `batch` request(s).'),
    ),
    moveOperationResponse: v.pipe(
      UpdatedAtResponseSchema,
      v.description('The response of the `operationIndex` request for the `move` operation.'),
    ),
  }),
  v.metadata({ ref: 'replaceAllObjectsResponse' }),
)

export type ReplaceAllObjectsResponse = v.InferOutput<typeof ReplaceAllObjectsResponseSchema>

export const RunIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Universally unique identifier (UUID) of a task run.'),
    v.metadata({ examples: ['6c02aeb1-775e-418e-870b-1faccd4b2c0f'] }),
  ),
  v.metadata({ ref: 'RunID' }),
)

export type RunID = v.InferOutput<typeof RunIDSchema>

export const EventIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Universally unique identifier (UUID) of an event.'),
    v.metadata({ examples: ['6c02aeb1-775e-418e-870b-1faccd4b2c0f'] }),
  ),
  v.metadata({ ref: 'EventID' }),
)

export type EventID = v.InferOutput<typeof EventIDSchema>

export const EventStatusSchema = v.pipe(
  v.union([
    v.picklist(['created', 'started', 'retried', 'failed', 'succeeded', 'critical']),
    v.null(),
  ]),
  v.metadata({ ref: 'EventStatus' }),
)

export type EventStatus = v.InferOutput<typeof EventStatusSchema>

export const EventTypeSchema = v.pipe(
  v.picklist(['fetch', 'record', 'log', 'transform']),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const PublishedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Date and time when the resource was published, in RFC 3339 format.'),
  ),
  v.metadata({ ref: 'PublishedAt' }),
)

export type PublishedAt = v.InferOutput<typeof PublishedAtSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.strictObject({
      eventID: EventIDSchema,
      runID: RunIDSchema,
      status: EventStatusSchema,
      type: EventTypeSchema,
      batchSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.multipleOf(1)),
        v.description('The extracted record batch size.'),
        v.metadata({ examples: [10] }),
      ),
      data: v.optional(v.union([v.any(), v.null()])),
      publishedAt: PublishedAtSchema,
    }),
    v.description('An event describe a step of the task execution flow.'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const CreatedAt2Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Date and time when the resource was created, in RFC 3339 format.'),
  ),
  v.metadata({ ref: 'CreatedAt' }),
)

export type CreatedAt2 = v.InferOutput<typeof CreatedAt2Schema>

export const WatchResponseSchema = v.pipe(
  v.strictObject({
    runID: RunIDSchema,
    eventID: v.optional(EventIDSchema),
    data: v.optional(
      v.pipe(
        v.array(v.object({})),
        v.description(
          'This field is always null when used with the Push endpoint.\nWhen used for a source discover or source validate run, it will include the sampled data of the source.\n',
        ),
      ),
    ),
    events: v.optional(
      v.pipe(
        v.array(EventSchema),
        v.description('in case of error, observability events will be added to the response.'),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a message describing the outcome of the operation that has been ran (push, discover or validate) run.',
        ),
      ),
    ),
    createdAt: v.optional(CreatedAt2Schema),
  }),
  v.metadata({ ref: 'WatchResponse' }),
)

export type WatchResponse = v.InferOutput<typeof WatchResponseSchema>

export const ReplaceAllObjectsWithTransformationResponseSchema = v.pipe(
  v.strictObject({
    copyOperationResponse: v.pipe(
      UpdatedAtResponseSchema,
      v.description('The response of the `operationIndex` request for the `copy` operation.'),
    ),
    watchResponses: v.pipe(
      v.array(WatchResponseSchema),
      v.description('The response of the `push` request(s).'),
    ),
    moveOperationResponse: v.pipe(
      UpdatedAtResponseSchema,
      v.description('The response of the `operationIndex` request for the `move` operation.'),
    ),
  }),
  v.metadata({ ref: 'replaceAllObjectsWithTransformationResponse' }),
)

export type ReplaceAllObjectsWithTransformationResponse = v.InferOutput<
  typeof ReplaceAllObjectsWithTransformationResponseSchema
>

export const PathInPathParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
)
export const ParametersParamsSchema = resolver(v.any())
export const IndexNameParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
)
export const ObjectIDParamsSchema = resolver(ObjectIDSchema)
export const GetVersionParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const ForwardToReplicasParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ParametersObjectIDParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
)
export const ReplaceExistingSynonymsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const KeyStringParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })),
)
export const ObjectIDRuleParamsSchema = resolver(RuleIDSchema)
export const ClearExistingRulesParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const DictionaryNameParamsSchema = resolver(DictionaryTypeSchema)
export const PageParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === 'null' ? null : input)),
      v.nullable(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
    ),
    null,
  ),
)
export const HitsPerPageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '100',
    ),
    v.metadata({ default: 100 }),
  ),
)
export const UserIDInHeaderParamsSchema = resolver(UserIDSchema)
export const UserIDInPathParamsSchema = resolver(UserIDSchema)

export const CorrelationIDHeaderSchema = resolver(v.string())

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
  content: { 'application/json': { schema: resolver(ErrorBaseSchema) } },
}
export const FeatureNotEnabledResponse = {
  description: 'This feature is not enabled on your Algolia account.',
  content: { 'application/json': { schema: resolver(ErrorBaseSchema) } },
}
export const MethodNotAllowedResponse = {
  description: 'Method not allowed with this API key.',
  content: { 'application/json': { schema: resolver(ErrorBaseSchema) } },
}
export const IndexNotFoundResponse = {
  description: 'Index not found.',
  content: { 'application/json': { schema: resolver(ErrorBaseSchema) } },
}
export const DeletedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }),
          v.description('Response, taskID, and deletion timestamp.'),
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
        v.pipe(
          v.partial(
            v.strictObject({
              taskID: TaskIDSchema,
              updatedAt: UpdatedAtSchema,
              objectID: ObjectIDSchema,
            }),
          ),
          v.description('Response, taskID, unique object identifier, and an update timestamp.'),
        ),
      ),
    },
  },
}
export const UpdatedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: { 'application/json': { schema: resolver(UpdatedAtResponseSchema) } },
}
export const CreatedAtResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.strictObject({ createdAt: CreatedAtSchema }),
          v.description('Response and creation timestamp.'),
        ),
      ),
    },
  },
}
export const IndexInSameAppResponse = {
  description: 'Indices are in the same application. Use operationIndex instead.',
  content: { 'application/json': { schema: resolver(ErrorBaseSchema) } },
}
export const IndexAlreadyExistsResponse = {
  description: 'Destination index already exists.',
  content: { 'application/json': { schema: resolver(ErrorBaseSchema) } },
}
