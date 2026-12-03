import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const BuiltInOperationTypeSchema = type(
  "'Increment' | 'Decrement' | 'Add' | 'Remove' | 'AddUnique' | 'IncrementFrom' | 'IncrementSet'",
).describe('How to change the attribute.')

export type BuiltInOperationType = typeof BuiltInOperationTypeSchema.infer

export const BuiltInOperationValueSchema = type(
  type('string').describe(
    'A string to append or remove for the `Add`, `Remove`, and `AddUnique` operations.',
  ),
).or(
  type('number.integer').describe(
    'A number to add, remove, or append, depending on the operation.',
  ),
)

export type BuiltInOperationValue = typeof BuiltInOperationValueSchema.infer

export const BuiltInOperationSchema = type({
  _operation: BuiltInOperationTypeSchema,
  value: BuiltInOperationValueSchema,
  '+': 'reject',
}).describe('Update to perform on the attribute.')

export type BuiltInOperation = typeof BuiltInOperationSchema.infer

export const AttributeToUpdateSchema = type('string').or(BuiltInOperationSchema)

export type AttributeToUpdate = typeof AttributeToUpdateSchema.infer

export const ErrorBaseSchema = type({ 'message?': 'string', '+': 'delete' }).describe('Error.')

export type ErrorBase = typeof ErrorBaseSchema.infer

export const ParamsAsStringSchema = type('string').describe(
  'Search parameters as a URL-encoded query string.',
)

export type ParamsAsString = typeof ParamsAsStringSchema.infer

export const SearchParamsStringSchema = type({
  'params?': ParamsAsStringSchema,
  '+': 'reject',
}).describe('Search parameters as query string.')

export type SearchParamsString = typeof SearchParamsStringSchema.infer

export const QuerySchema = type('string').describe('Search query.')

export type Query = typeof QuerySchema.infer

export const SearchParamsQuerySchema = type({ 'query?': QuerySchema, '+': 'reject' })

export type SearchParamsQuery = typeof SearchParamsQuerySchema.infer

export const SimilarQuerySchema = type('string').describe(
  'Keywords to be used instead of the search query to conduct a more broader search.\nUsing the `similarQuery` parameter changes other settings\n- `queryType` is set to `prefixNone`.\n- `removeStopWords` is set to true.\n- `words` is set as the first ranking criterion.\n- All remaining words are treated as `optionalWords`.\nSince the `similarQuery` is supposed to do a broad search, they usually return many results.\nCombine it with `filters` to narrow down the list of results.\n',
)

export type SimilarQuery = typeof SimilarQuerySchema.infer

export const FiltersSchema = type('string').describe(
  "Filter expression to only include items that match the filter criteria in the response.\n\nYou can use these filter expressions:\n\n- **Numeric filters.** `<facet> <op> <number>`, where `<op>` is one of `<`, `<=`, `=`, `!=`, `>`, `>=`.\n- **Ranges.** `<facet>:<lower> TO <upper>`, where `<lower>` and `<upper>` are the lower and upper limits of the range (inclusive).\n- **Facet filters.** `<facet>:<value>`, where `<facet>` is a facet attribute (case-sensitive) and `<value>` a facet value.\n- **Tag filters.** `_tags:<value>` or just `<value>` (case-sensitive).\n- **Boolean filters.** `<facet>: true | false`.\n\nYou can combine filters with `AND`, `OR`, and `NOT` operators with the following restrictions:\n\n- You can only combine filters of the same type with `OR`.\n  **Not supported:** `facet:value OR num > 3`.\n- You can't use `NOT` with combinations of filters.\n  **Not supported:** `NOT(facet:value OR facet:value)`\n- You can't combine conjunctions (`AND`) with `OR`.\n  **Not supported:** `facet:value OR (facet:value AND facet:value)`\n\nUse quotes if the facet attribute name or facet value contains spaces, keywords (`OR`, `AND`, `NOT`), or quotes.\nIf a facet attribute is an array, the filter matches if it matches at least one element of the array.\n\nFor more information, see [Filters](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering).\n",
)

export type Filters = typeof FiltersSchema.infer

export const FacetFiltersSchema = scope({
  FacetFiltersSchema: [
    'FacetFiltersSchema[] | string',
    '@',
    "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
  ],
}).export().FacetFiltersSchema

export type FacetFilters = typeof FacetFiltersSchema.infer

export const OptionalFiltersSchema = scope({
  OptionalFiltersSchema: [
    'OptionalFiltersSchema[] | string',
    '@',
    "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
  ],
}).export().OptionalFiltersSchema

export type OptionalFilters = typeof OptionalFiltersSchema.infer

export const NumericFiltersSchema = scope({
  NumericFiltersSchema: [
    'NumericFiltersSchema[] | string',
    '@',
    'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
  ],
}).export().NumericFiltersSchema

export type NumericFilters = typeof NumericFiltersSchema.infer

export const TagFiltersSchema = scope({
  TagFiltersSchema: [
    'TagFiltersSchema[] | string',
    '@',
    "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
  ],
}).export().TagFiltersSchema

export type TagFilters = typeof TagFiltersSchema.infer

export const SumOrFiltersScoresSchema = type('boolean').describe(
  'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
)

export type SumOrFiltersScores = typeof SumOrFiltersScoresSchema.infer

export const RestrictSearchableAttributesSchema = type('string[]').describe(
  'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
)

export type RestrictSearchableAttributes = typeof RestrictSearchableAttributesSchema.infer

export const FacetingAfterDistinctSchema = type('boolean').describe(
  "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
)

export type FacetingAfterDistinct = typeof FacetingAfterDistinctSchema.infer

export const PageSchema = type('number.integer >= 0').describe(
  'Page of search results to retrieve.',
)

export type Page = typeof PageSchema.infer

export const LengthSchema = type('number.integer >= 0 & number.integer <= 1000').describe(
  'Number of hits to retrieve (used in combination with `offset`).',
)

export type Length = typeof LengthSchema.infer

export const AroundLatLngSchema = type('string').describe(
  'Coordinates for the center of a circle, expressed as a comma-separated string of latitude and longitude.\n\nOnly records included within a circle around this central location are included in the results.\nThe radius of the circle is determined by the `aroundRadius` and `minimumAroundRadius` settings.\nThis parameter is ignored if you also specify `insidePolygon` or `insideBoundingBox`.\n',
)

export type AroundLatLng = typeof AroundLatLngSchema.infer

export const AroundLatLngViaIPSchema = type('boolean').describe(
  "Whether to obtain the coordinates from the request's IP address.",
)

export type AroundLatLngViaIP = typeof AroundLatLngViaIPSchema.infer

export const AroundRadiusAllSchema = type("'all'").describe(
  "Return all records with a valid `_geoloc` attribute. Don't filter by distance.",
)

export type AroundRadiusAll = typeof AroundRadiusAllSchema.infer

export const AroundRadiusSchema = type(
  type('number.integer >= 1').describe(
    'Maximum search radius around a central location in meters.',
  ),
)
  .or(AroundRadiusAllSchema)
  .describe(
    'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
  )

export type AroundRadius = typeof AroundRadiusSchema.infer

export const AroundPrecisionFromValueSchema = type(
  type({
    'from?': type('number.integer').describe(
      'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
    ),
    'value?': type('number.integer').describe(
      'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
    ),
  }).describe('Range object with lower and upper values in meters to define custom ranges.'),
).array()

export type AroundPrecisionFromValue = typeof AroundPrecisionFromValueSchema.infer

export const AroundPrecisionSchema = type(
  type('number.integer').describe(
    'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
  ),
)
  .or(AroundPrecisionFromValueSchema)
  .describe(
    'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
  )

export type AroundPrecision = typeof AroundPrecisionSchema.infer

export const MinimumAroundRadiusSchema = type('number.integer >= 1').describe(
  "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
)

export type MinimumAroundRadius = typeof MinimumAroundRadiusSchema.infer

export const InsideBoundingBoxArraySchema = type(type('number[]').and(type('unknown[] == 4')))
  .array()
  .describe(
    'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
  )

export type InsideBoundingBoxArray = typeof InsideBoundingBoxArraySchema.infer

export const InsideBoundingBoxSchema = type(type('string').or('null')).or(
  InsideBoundingBoxArraySchema,
)

export type InsideBoundingBox = typeof InsideBoundingBoxSchema.infer

export const InsidePolygonSchema = type(type('number[]').and(type('6 <= unknown[] <= 20000')))
  .array()
  .describe(
    'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
  )

export type InsidePolygon = typeof InsidePolygonSchema.infer

export const SupportedLanguageSchema = type
  .enumerated(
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
  )
  .describe('ISO code for a supported language.')

export type SupportedLanguage = typeof SupportedLanguageSchema.infer

export const NaturalLanguagesSchema = type(SupportedLanguageSchema)
  .array()
  .describe(
    'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
  )

export type NaturalLanguages = typeof NaturalLanguagesSchema.infer

export const RuleContextsSchema = type('string[]').describe(
  'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
)

export type RuleContexts = typeof RuleContextsSchema.infer

export const PersonalizationImpactSchema = type(
  'number.integer >= 0 & number.integer <= 100',
).describe(
  'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
)

export type PersonalizationImpact = typeof PersonalizationImpactSchema.infer

export const UserTokenSchema = type('string').describe(
  'Unique pseudonymous or anonymous user identifier.\n\nThis helps with analytics and click and conversion events.\nFor more information, see [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken).\n',
)

export type UserToken = typeof UserTokenSchema.infer

export const GetRankingInfoSchema = type('boolean').describe(
  'Whether the search response should include detailed ranking information.',
)

export type GetRankingInfo = typeof GetRankingInfoSchema.infer

export const SynonymsSchema = type('boolean').describe(
  "Whether to take into account an index's synonyms for this search.",
)

export type Synonyms = typeof SynonymsSchema.infer

export const ClickAnalyticsSchema = type('boolean').describe(
  'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
)

export type ClickAnalytics = typeof ClickAnalyticsSchema.infer

export const AnalyticsSchema = type('boolean').describe(
  'Whether this search will be included in Analytics.',
)

export type Analytics = typeof AnalyticsSchema.infer

export const AnalyticsTagsSchema = type('string[]').describe(
  'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
)

export type AnalyticsTags = typeof AnalyticsTagsSchema.infer

export const PercentileComputationSchema = type('boolean').describe(
  'Whether to include this search when calculating processing-time percentiles.',
)

export type PercentileComputation = typeof PercentileComputationSchema.infer

export const EnableABTestSchema = type('boolean').describe(
  'Whether to enable A/B testing for this search.',
)

export type EnableABTest = typeof EnableABTestSchema.infer

export const BaseSearchParamsWithoutQuerySchema = type({
  'similarQuery?': SimilarQuerySchema,
  'filters?': FiltersSchema,
  'facetFilters?': FacetFiltersSchema,
  'optionalFilters?': OptionalFiltersSchema,
  'numericFilters?': NumericFiltersSchema,
  'tagFilters?': TagFiltersSchema,
  'sumOrFiltersScores?': SumOrFiltersScoresSchema,
  'restrictSearchableAttributes?': RestrictSearchableAttributesSchema,
  'facets?': type('string[]').describe(
    'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
  ),
  'facetingAfterDistinct?': FacetingAfterDistinctSchema,
  'page?': PageSchema,
  'offset?': type('number.integer').describe('Position of the first hit to retrieve.'),
  'length?': LengthSchema,
  'aroundLatLng?': AroundLatLngSchema,
  'aroundLatLngViaIP?': AroundLatLngViaIPSchema,
  'aroundRadius?': AroundRadiusSchema,
  'aroundPrecision?': AroundPrecisionSchema,
  'minimumAroundRadius?': MinimumAroundRadiusSchema,
  'insideBoundingBox?': InsideBoundingBoxSchema,
  'insidePolygon?': InsidePolygonSchema,
  'naturalLanguages?': NaturalLanguagesSchema,
  'ruleContexts?': RuleContextsSchema,
  'personalizationImpact?': PersonalizationImpactSchema,
  'userToken?': UserTokenSchema,
  'getRankingInfo?': GetRankingInfoSchema,
  'synonyms?': SynonymsSchema,
  'clickAnalytics?': ClickAnalyticsSchema,
  'analytics?': AnalyticsSchema,
  'analyticsTags?': AnalyticsTagsSchema,
  'percentileComputation?': PercentileComputationSchema,
  'enableABTest?': EnableABTestSchema,
  '+': 'reject',
})

export type BaseSearchParamsWithoutQuery = typeof BaseSearchParamsWithoutQuerySchema.infer

export const BaseSearchParamsSchema = type(SearchParamsQuerySchema).and(
  BaseSearchParamsWithoutQuerySchema,
)

export type BaseSearchParams = typeof BaseSearchParamsSchema.infer

export const AttributesToRetrieveSchema = type('string[]').describe(
  'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
)

export type AttributesToRetrieve = typeof AttributesToRetrieveSchema.infer

export const RelevancyStrictnessSchema = type('number.integer').describe(
  "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
)

export type RelevancyStrictness = typeof RelevancyStrictnessSchema.infer

export const AttributesToHighlightSchema = type('string[]').describe(
  'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
)

export type AttributesToHighlight = typeof AttributesToHighlightSchema.infer

export const AttributesToSnippetSchema = type('string[]').describe(
  'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
)

export type AttributesToSnippet = typeof AttributesToSnippetSchema.infer

export const HighlightPreTagSchema = type('string').describe(
  'HTML tag to insert before the highlighted parts in all highlighted results and snippets.',
)

export type HighlightPreTag = typeof HighlightPreTagSchema.infer

export const HighlightPostTagSchema = type('string').describe(
  'HTML tag to insert after the highlighted parts in all highlighted results and snippets.',
)

export type HighlightPostTag = typeof HighlightPostTagSchema.infer

export const SnippetEllipsisTextSchema = type('string').describe(
  'String used as an ellipsis indicator when a snippet is truncated.',
)

export type SnippetEllipsisText = typeof SnippetEllipsisTextSchema.infer

export const RestrictHighlightAndSnippetArraysSchema = type('boolean').describe(
  'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
)

export type RestrictHighlightAndSnippetArrays = typeof RestrictHighlightAndSnippetArraysSchema.infer

export const HitsPerPageSchema = type('number.integer >= 1 & number.integer <= 1000').describe(
  'Number of hits per page.',
)

export type HitsPerPage = typeof HitsPerPageSchema.infer

export const MinWordSizefor1TypoSchema = type('number.integer').describe(
  'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
)

export type MinWordSizefor1Typo = typeof MinWordSizefor1TypoSchema.infer

export const MinWordSizefor2TyposSchema = type('number.integer').describe(
  'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
)

export type MinWordSizefor2Typos = typeof MinWordSizefor2TyposSchema.infer

export const TypoToleranceEnumSchema = type("'min' | 'strict' | 'true' | 'false'").describe(
  '- `min`. Return matches with the lowest number of typos.\n  For example, if you have matches without typos, only include those.\n  But if there are no matches without typos (with 1 typo), include matches with 1 typo (2 typos).\n- `strict`. Return matches with the two lowest numbers of typos.\n  With `strict`, the Typo ranking criterion is applied first in the `ranking` setting.\n',
)

export type TypoToleranceEnum = typeof TypoToleranceEnumSchema.infer

export const TypoToleranceSchema = type(
  type('boolean').describe(
    'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
  ),
)
  .or(TypoToleranceEnumSchema)
  .describe(
    'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
  )

export type TypoTolerance = typeof TypoToleranceSchema.infer

export const AllowTyposOnNumericTokensSchema = type('boolean').describe(
  'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
)

export type AllowTyposOnNumericTokens = typeof AllowTyposOnNumericTokensSchema.infer

export const DisableTypoToleranceOnAttributesSchema = type('string[]').describe(
  'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
)

export type DisableTypoToleranceOnAttributes = typeof DisableTypoToleranceOnAttributesSchema.infer

export const BooleanStringSchema = type("'true' | 'false'")

export type BooleanString = typeof BooleanStringSchema.infer

export const IgnorePluralsSchema = type(
  type(
    type(SupportedLanguageSchema)
      .array()
      .describe(
        'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
      ),
  ).or(BooleanStringSchema),
)
  .or(
    type('boolean').describe(
      "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
    ),
  )
  .describe(
    'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
  )

export type IgnorePlurals = typeof IgnorePluralsSchema.infer

export const RemoveStopWordsSchema = type(
  type(SupportedLanguageSchema)
    .array()
    .describe(
      'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
    ),
)
  .or(
    type('boolean').describe(
      'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
    ),
  )
  .describe(
    'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
  )

export type RemoveStopWords = typeof RemoveStopWordsSchema.infer

export const QueryLanguagesSchema = type(SupportedLanguageSchema)
  .array()
  .describe(
    "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
  )

export type QueryLanguages = typeof QueryLanguagesSchema.infer

export const DecompoundQuerySchema = type('boolean').describe(
  "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
)

export type DecompoundQuery = typeof DecompoundQuerySchema.infer

export const EnableRulesSchema = type('boolean').describe('Whether to enable rules.')

export type EnableRules = typeof EnableRulesSchema.infer

export const EnablePersonalizationSchema = type('boolean').describe(
  'Whether to enable Personalization.',
)

export type EnablePersonalization = typeof EnablePersonalizationSchema.infer

export const QueryTypeSchema = type("'prefixLast' | 'prefixAll' | 'prefixNone'").describe(
  'Determines if and how query words are interpreted as prefixes.\n\nBy default, only the last query word is treated as a prefix (`prefixLast`).\nTo turn off prefix search, use `prefixNone`.\nAvoid `prefixAll`, which treats all query words as prefixes.\nThis might lead to counterintuitive results and makes your search slower.\n\nFor more information, see [Prefix searching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/prefix-searching).\n',
)

export type QueryType = typeof QueryTypeSchema.infer

export const RemoveWordsIfNoResultsSchema = type(
  "'none' | 'lastWords' | 'firstWords' | 'allOptional'",
).describe(
  "Strategy for removing words from the query when it doesn't return any results.\nThis helps to avoid returning empty search results.\n\n- `none`.\n  No words are removed when a query doesn't return results.\n\n- `lastWords`.\n  Treat the last (then second to last, then third to last) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `firstWords`.\n  Treat the first (then second, then third) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `allOptional`.\n  Treat all words as optional.\n\nFor more information, see [Remove words to improve results](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/in-depth/why-use-remove-words-if-no-results).\n",
)

export type RemoveWordsIfNoResults = typeof RemoveWordsIfNoResultsSchema.infer

export const ModeSchema = type("'neuralSearch' | 'keywordSearch'").describe(
  'Search mode the index will use to query for results.\n\nThis setting only applies to indices, for which Algolia enabled NeuralSearch for you.\n',
)

export type Mode = typeof ModeSchema.infer

export const SemanticSearchSchema = type({
  'eventSources?': type(
    type('string[]').describe(
      'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
    ),
  ).or('null'),
}).describe(
  'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
)

export type SemanticSearch = typeof SemanticSearchSchema.infer

export const AdvancedSyntaxSchema = type('boolean').describe(
  'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
)

export type AdvancedSyntax = typeof AdvancedSyntaxSchema.infer

export const OptionalWordsArraySchema = type('string[]').describe(
  'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
)

export type OptionalWordsArray = typeof OptionalWordsArraySchema.infer

export const OptionalWordsSchema = type(type('string').or('null'))
  .or(OptionalWordsArraySchema)
  .describe(
    'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
  )

export type OptionalWords = typeof OptionalWordsSchema.infer

export const DisableExactOnAttributesSchema = type('string[]').describe(
  'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
)

export type DisableExactOnAttributes = typeof DisableExactOnAttributesSchema.infer

export const ExactOnSingleWordQuerySchema = type("'attribute' | 'none' | 'word'").describe(
  'Determines how the [Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes) is computed when the search query has only one word.\n\n- `attribute`.\n  The Exact ranking criterion is 1 if the query word and attribute value are the same.\n  For example, a search for "road" will match the value "road", but not "road trip".\n\n- `none`.\n  The Exact ranking criterion is ignored on single-word searches.\n\n- `word`.\n  The Exact ranking criterion is 1 if the query word is found in the attribute value.\n  The query word must have at least 3 characters and must not be a stop word.\n  Only exact matches will be highlighted,\n  partial and prefix matches won\'t.\n',
)

export type ExactOnSingleWordQuery = typeof ExactOnSingleWordQuerySchema.infer

export const AlternativesAsExactSchema = type(
  "'ignorePlurals' | 'singleWordSynonym' | 'multiWordsSynonym' | 'ignoreConjugations'",
)

export type AlternativesAsExact = typeof AlternativesAsExactSchema.infer

export const IndexSettingsAlternativesAsExactSchema = type(AlternativesAsExactSchema)
  .array()
  .describe(
    'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
  )

export type IndexSettingsAlternativesAsExact = typeof IndexSettingsAlternativesAsExactSchema.infer

export const AdvancedSyntaxFeaturesSchema = type("'exactPhrase' | 'excludeWords'")

export type AdvancedSyntaxFeatures = typeof AdvancedSyntaxFeaturesSchema.infer

export const IndexSettingsAdvancedSyntaxFeaturesSchema = type(AdvancedSyntaxFeaturesSchema)
  .array()
  .describe(
    'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
  )

export type IndexSettingsAdvancedSyntaxFeatures =
  typeof IndexSettingsAdvancedSyntaxFeaturesSchema.infer

export const DistinctSchema = type(
  type('boolean').describe(
    'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
  ),
)
  .or(
    type('number.integer >= 0 & number.integer <= 4').describe(
      "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
    ),
  )
  .describe(
    'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
  )

export type Distinct = typeof DistinctSchema.infer

export const ReplaceSynonymsInHighlightSchema = type('boolean').describe(
  'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
)

export type ReplaceSynonymsInHighlight = typeof ReplaceSynonymsInHighlightSchema.infer

export const MinProximitySchema = type('number.integer >= 1 & number.integer <= 7').describe(
  'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
)

export type MinProximity = typeof MinProximitySchema.infer

export const ResponseFieldsSchema = type('string[]').describe(
  "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
)

export type ResponseFields = typeof ResponseFieldsSchema.infer

export const MaxValuesPerFacetSchema = type('number.integer <= 1000').describe(
  'Maximum number of facet values to return for each facet.',
)

export type MaxValuesPerFacet = typeof MaxValuesPerFacetSchema.infer

export const SortFacetValuesBySchema = type('string').describe(
  "Order in which to retrieve facet values.\n- `count`.\n  Facet values are retrieved by decreasing count.\n  The count is the number of matching records containing this facet value.\n- `alpha`.\n  Retrieve facet values alphabetically.\nThis setting doesn't influence how facet values are displayed in your UI (see `renderingContent`).\nFor more information, see [facet value display](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/facet-display/js).\n",
)

export type SortFacetValuesBy = typeof SortFacetValuesBySchema.infer

export const AttributeCriteriaComputedByMinProximitySchema = type('boolean').describe(
  'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
)

export type AttributeCriteriaComputedByMinProximity =
  typeof AttributeCriteriaComputedByMinProximitySchema.infer

export const AttributeCriteriaComputedBySchema = type("'minProximity' | 'best' | 'sum'").describe(
  "Strategy for computing the Attribute ranking criterion.\nThis mainly affects multi-word queries with matches in more than one attribute.\n\nThe `ranking` setting decides whether `best` takes effect.\nWhen Attribute comes after Proximity, which is the default order, the engine always uses the `minProximity` strategy and ignores `best`.\nTo select `best`, move Attribute before Proximity in `ranking`.\nThe `sum` strategy applies in both orders.\n\n- `minProximity`.\n  Pick the best matching attribute from the attributes that form the best proximity score.\n  On an ordered attribute, the match position breaks ties.\n- `best`.\n  Pick the best matching attribute from all attributes that match any query word.\n  On an ordered attribute, the match position breaks ties.\n- `sum`.\n  Add up a score for every query word instead of picking one attribute.\n  Each word's score comes from the attribute it matched, and from its position in that attribute when the attribute is ordered.\n  A query word that matches nothing adds a large penalty.\n  A record with a lower total ranks higher.\n  A record therefore cannot rank high only because one word of a multi-word query matched a top attribute.\n  Use `sum` with short, relevant attributes, and set long-text attributes to unordered.\n",
)

export type AttributeCriteriaComputedBy = typeof AttributeCriteriaComputedBySchema.infer

export const OrderSchema = type('string[]').describe(
  'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
)

export type Order = typeof OrderSchema.infer

export const FacetsSchema = type({ 'order?': OrderSchema, '+': 'reject' }).describe(
  'Order of facet names.',
)

export type Facets = typeof FacetsSchema.infer

export const SortRemainingBySchema = type("'count' | 'alpha' | 'hidden'").describe(
  "Order of facet values that aren't explicitly positioned with the `order` setting.\n\n- `count`.\n  Order remaining facet values by decreasing count.\n  The count is the number of matching records containing this facet value.\n\n- `alpha`.\n  Sort facet values alphabetically.\n\n- `hidden`.\n  Don't show facet values that aren't explicitly positioned.\n",
)

export type SortRemainingBy = typeof SortRemainingBySchema.infer

export const HideSchema = type('string[]').describe('Hide facet values.')

export type Hide = typeof HideSchema.infer

export const ValueSchema = type({
  'order?': OrderSchema,
  'sortRemainingBy?': SortRemainingBySchema,
  'hide?': HideSchema,
  '+': 'reject',
})

export type Value = typeof ValueSchema.infer

export const ValuesSchema = type({ '[string]': ValueSchema }).describe(
  'Order of facet values. One object for each facet.',
)

export type Values = typeof ValuesSchema.infer

export const FacetOrderingSchema = type({
  'facets?': FacetsSchema,
  'values?': ValuesSchema,
  '+': 'reject',
}).describe('Order of facet names and facet values in your UI.')

export type FacetOrdering = typeof FacetOrderingSchema.infer

export const RedirectURLSchema = type({ 'url?': 'string', '+': 'reject' }).describe(
  'The redirect rule container.',
)

export type RedirectURL = typeof RedirectURLSchema.infer

export const BannerImageUrlSchema = type({ 'url?': 'string', '+': 'reject' }).describe(
  'URL for an image to show inside a banner.',
)

export type BannerImageUrl = typeof BannerImageUrlSchema.infer

export const BannerImageSchema = type({
  'urls?': type(BannerImageUrlSchema).array(),
  'title?': 'string',
  '+': 'reject',
}).describe('Image to show inside a banner.')

export type BannerImage = typeof BannerImageSchema.infer

export const BannerLinkSchema = type({ 'url?': 'string', '+': 'reject' }).describe(
  'Link for a banner defined in the Merchandising Studio.',
)

export type BannerLink = typeof BannerLinkSchema.infer

export const BannerSchema = type({
  'image?': BannerImageSchema,
  'link?': BannerLinkSchema,
  '+': 'reject',
}).describe('Banner with image and link to redirect users.')

export type Banner = typeof BannerSchema.infer

export const BannersSchema = type(BannerSchema)
  .array()
  .describe('Banners defined in the Merchandising Studio for a given search.')

export type Banners = typeof BannersSchema.infer

export const ResultCardSchema = type({
  'enabled?': type('boolean').describe('Whether to show the Result Card for the current search.'),
  '+': 'reject',
}).describe('Agent Studio Result Card to display for a given search.')

export type ResultCard = typeof ResultCardSchema.infer

export const WidgetsSchema = type({
  'banners?': BannersSchema,
  'resultCard?': ResultCardSchema,
  '+': 'reject',
}).describe('Widgets returned from any rules that are applied to the current search.')

export type Widgets = typeof WidgetsSchema.infer

export const RenderingContentSchema = type({
  'facetOrdering?': FacetOrderingSchema,
  'redirect?': RedirectURLSchema,
  'widgets?': WidgetsSchema,
  '+': 'reject',
}).describe(
  'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
)

export type RenderingContent = typeof RenderingContentSchema.infer

export const EnableReRankingSchema = type('boolean').describe(
  'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
)

export type EnableReRanking = typeof EnableReRankingSchema.infer

export const ReRankingApplyFilterSchema = scope({
  ReRankingApplyFilterSchema: [
    'ReRankingApplyFilterSchema[] | string',
    '@',
    'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
  ],
}).export().ReRankingApplyFilterSchema

export type ReRankingApplyFilter = typeof ReRankingApplyFilterSchema.infer

export const IndexSettingsAsSearchParamsSchema = type({
  'attributesToRetrieve?': AttributesToRetrieveSchema,
  'ranking?': type('string[]').describe(
    'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
  ),
  'relevancyStrictness?': RelevancyStrictnessSchema,
  'attributesToHighlight?': AttributesToHighlightSchema,
  'attributesToSnippet?': AttributesToSnippetSchema,
  'highlightPreTag?': HighlightPreTagSchema,
  'highlightPostTag?': HighlightPostTagSchema,
  'snippetEllipsisText?': SnippetEllipsisTextSchema,
  'restrictHighlightAndSnippetArrays?': RestrictHighlightAndSnippetArraysSchema,
  'hitsPerPage?': HitsPerPageSchema,
  'minWordSizefor1Typo?': MinWordSizefor1TypoSchema,
  'minWordSizefor2Typos?': MinWordSizefor2TyposSchema,
  'typoTolerance?': TypoToleranceSchema,
  'allowTyposOnNumericTokens?': AllowTyposOnNumericTokensSchema,
  'disableTypoToleranceOnAttributes?': DisableTypoToleranceOnAttributesSchema,
  'ignorePlurals?': IgnorePluralsSchema,
  'removeStopWords?': RemoveStopWordsSchema,
  'queryLanguages?': QueryLanguagesSchema,
  'decompoundQuery?': DecompoundQuerySchema,
  'enableRules?': EnableRulesSchema,
  'enablePersonalization?': EnablePersonalizationSchema,
  'queryType?': QueryTypeSchema,
  'removeWordsIfNoResults?': RemoveWordsIfNoResultsSchema,
  'mode?': ModeSchema,
  'semanticSearch?': SemanticSearchSchema,
  'advancedSyntax?': AdvancedSyntaxSchema,
  'optionalWords?': OptionalWordsSchema,
  'disableExactOnAttributes?': DisableExactOnAttributesSchema,
  'exactOnSingleWordQuery?': ExactOnSingleWordQuerySchema,
  'alternativesAsExact?': IndexSettingsAlternativesAsExactSchema,
  'advancedSyntaxFeatures?': IndexSettingsAdvancedSyntaxFeaturesSchema,
  'distinct?': DistinctSchema,
  'replaceSynonymsInHighlight?': ReplaceSynonymsInHighlightSchema,
  'minProximity?': MinProximitySchema,
  'responseFields?': ResponseFieldsSchema,
  'maxValuesPerFacet?': MaxValuesPerFacetSchema,
  'sortFacetValuesBy?': SortFacetValuesBySchema,
  'attributeCriteriaComputedByMinProximity?': AttributeCriteriaComputedByMinProximitySchema,
  'attributeCriteriaComputedBy?': AttributeCriteriaComputedBySchema,
  'renderingContent?': RenderingContentSchema,
  'enableReRanking?': EnableReRankingSchema,
  'reRankingApplyFilter?': type(ReRankingApplyFilterSchema).or('null'),
  '+': 'reject',
})

export type IndexSettingsAsSearchParams = typeof IndexSettingsAsSearchParamsSchema.infer

export const AllowReRankingOnPersonalizationSchema = type('boolean').describe(
  "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
)

export type AllowReRankingOnPersonalization = typeof AllowReRankingOnPersonalizationSchema.infer

export const SearchParamsAllowReRankingSchema = type({
  'allowReRankingOnPersonalization?': AllowReRankingOnPersonalizationSchema,
  '+': 'reject',
})

export type SearchParamsAllowReRanking = typeof SearchParamsAllowReRankingSchema.infer

export const SearchParamsObjectSchema = type(
  type(BaseSearchParamsSchema).and(IndexSettingsAsSearchParamsSchema),
)
  .and(SearchParamsAllowReRankingSchema)
  .describe('Each parameter value, including the `query` must not be larger than 512 bytes.')

export type SearchParamsObject = typeof SearchParamsObjectSchema.infer

export const SearchParamsSchema = type(SearchParamsStringSchema).or(SearchParamsObjectSchema)

export type SearchParams = typeof SearchParamsSchema.infer

export const ProcessingTimeMSSchema = type('number.integer').describe(
  'Time the server took to process the request, in milliseconds.',
)

export type ProcessingTimeMS = typeof ProcessingTimeMSSchema.infer

export const RedirectRuleIndexMetadataSchema = type({
  source: type('string').describe('Source index for the redirect rule.'),
  dest: type('string').describe('Destination index for the redirect rule.'),
  reason: type('string').describe('Reason for the redirect rule.'),
  succeed: type('boolean').describe('Redirect rule status.'),
  data: type({ ruleObjectID: 'string' }).describe('Redirect rule data.'),
})

export type RedirectRuleIndexMetadata = typeof RedirectRuleIndexMetadataSchema.infer

export const UserDataSchema = type('unknown').describe(
  'An object with custom data.\n\nYou can store up to 32kB as custom data.\n',
)

export type UserData = typeof UserDataSchema.infer

export const BaseSearchResponseSchema = type({
  'abTestID?': type('number.integer').describe(
    'A/B test ID. This is only included in the response for indices that are part of an A/B test.',
  ),
  'abTestVariantID?': type('number.integer >= 1').describe(
    'Variant ID. This is only included in the response for indices that are part of an A/B test.',
  ),
  'aroundLatLng?': type('string')
    .and(/^(-?\d+(\.\d+)?),\s*(-?\d+(\.\d+)?)$/)
    .describe('Computed geographical location.'),
  'automaticRadius?': type('string').describe(
    'Distance from a central coordinate provided by `aroundLatLng`.',
  ),
  'exhaustive?': type({
    'facetsCount?': type('boolean').describe(
      'Whether the facet count is exhaustive (`true`) or approximate (`false`). See the [related discussion](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
    ),
    'facetValues?': type('boolean').describe(
      'The value is `false` if not all facet values are retrieved.',
    ),
    'nbHits?': type('boolean').describe(
      'Whether the `nbHits` is exhaustive (`true`) or approximate (`false`). When the query takes more than 50ms to be processed, the engine makes an approximation. This can happen when using complex filters on millions of records, when typo-tolerance was not exhaustive, or when enough hits have been retrieved (for example, after the engine finds 10,000 exact matches). `nbHits` is reported as non-exhaustive whenever an approximation is made, even if the approximation didn’t, in the end, impact the exhaustivity of the query.',
    ),
    'rulesMatch?': type('boolean').describe(
      'Rules matching exhaustivity. The value is `false` if rules were enable for this query, and could not be fully processed due a timeout. This is generally caused by the number of alternatives (such as typos) which is too large.',
    ),
    'typo?': type('boolean').describe(
      'Whether the typo search was exhaustive (`true`) or approximate (`false`). An approximation is done when the typo search query part takes more than 10% of the query budget (ie. 5ms by default) to be processed (this can happen when a lot of typo alternatives exist for the query). This field will not be included when typo-tolerance is entirely disabled.',
    ),
  }).describe(
    'Whether certain properties of the search response are calculated exhaustive (exact) or approximated.',
  ),
  'appliedRules?': type(type({})).array().describe('Rules applied to the query.'),
  'exhaustiveFacetsCount?': type('boolean').describe(
    'See the `facetsCount` field of the `exhaustive` object in the response.',
  ),
  'exhaustiveNbHits?': type('boolean').describe(
    'See the `nbHits` field of the `exhaustive` object in the response.',
  ),
  'exhaustiveTypo?': type('boolean').describe(
    'See the `typo` field of the `exhaustive` object in the response.',
  ),
  'facets?': type({ '[string]': type({ '[string]': 'number.integer' }) }).describe('Facet counts.'),
  'facets_stats?': type({
    '[string]': type({
      'min?': type('number').describe('Minimum value in the results.'),
      'max?': type('number').describe('Maximum value in the results.'),
      'avg?': type('number').describe('Average facet value in the results.'),
      'sum?': type('number').describe('Sum of all values in the results.'),
    }),
  }).describe('Statistics for numerical facets.'),
  'index?': type('string').describe('Index name used for the query.'),
  'indexUsed?': type('string').describe(
    "Index name used for the query. During A/B testing, the targeted index isn't always the index used by the query.",
  ),
  'message?': type('string').describe('Warnings about the query.'),
  'nbSortedHits?': type('number.integer').describe(
    'Number of hits selected and sorted by the relevant sort algorithm.',
  ),
  'parsedQuery?': type('string').describe(
    'Post-[normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/#what-does-normalization-mean) query string that will be searched.',
  ),
  'processingTimeMS?': ProcessingTimeMSSchema,
  'processingTimingsMS?': type({}).describe(
    'Experimental. List of processing steps and their times, in milliseconds. You can use this list to investigate performance issues.',
  ),
  'queryAfterRemoval?': type('string').describe(
    'Markup text indicating which parts of the original query have been removed to retrieve a non-empty result set.',
  ),
  'redirect?': type({ 'index?': type(RedirectRuleIndexMetadataSchema).array() }).describe(
    '[Redirect results to a URL](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/redirects), this this parameter is for internal use only.\n',
  ),
  'renderingContent?': RenderingContentSchema,
  'serverTimeMS?': type('number.integer').describe(
    'Time the server took to process the request, in milliseconds.',
  ),
  'serverUsed?': type('string').describe('Host name of the server that processed the request.'),
  'userData?': UserDataSchema,
  'queryID?': type('string').describe(
    'Unique identifier for the query. This is used for [click analytics](https://www.algolia.com/doc/guides/analytics/click-analytics).',
  ),
  '_automaticInsights?': type('boolean').describe(
    'Whether automatic events collection is enabled for the application.',
  ),
  '+': 'delete',
})

export type BaseSearchResponse = typeof BaseSearchResponseSchema.infer

export const NbHitsSchema = type('number.integer').describe('Number of results (hits).')

export type NbHits = typeof NbHitsSchema.infer

export const NbPagesSchema = type('number.integer').describe('Number of pages of results.')

export type NbPages = typeof NbPagesSchema.infer

export const SearchPaginationSchema = type({
  'page?': PageSchema,
  'nbHits?': NbHitsSchema,
  'nbPages?': NbPagesSchema,
  'hitsPerPage?': HitsPerPageSchema,
  '+': 'reject',
})

export type SearchPagination = typeof SearchPaginationSchema.infer

export const ObjectIDSchema = type('string').describe('Unique record identifier.')

export type ObjectID = typeof ObjectIDSchema.infer

export const HighlightedValueSchema = type('string').describe(
  'Highlighted attribute value, including HTML tags.',
)

export type HighlightedValue = typeof HighlightedValueSchema.infer

export const MatchLevelSchema = type("'none' | 'partial' | 'full'").describe(
  'Whether the whole query string matches or only a part.',
)

export type MatchLevel = typeof MatchLevelSchema.infer

export const HighlightResultOptionSchema = type({
  value: HighlightedValueSchema,
  matchLevel: MatchLevelSchema,
  matchedWords: type('string[]').describe('List of matched words from the search query.'),
  'fullyHighlighted?': type('boolean').describe(
    'Whether the entire attribute value is highlighted.',
  ),
  '+': 'reject',
}).describe('Surround words that match the query with HTML tags for highlighting.')

export type HighlightResultOption = typeof HighlightResultOptionSchema.infer

export const HighlightResultMapSchema = scope({
  HighlightResultOptionSchema: HighlightResultOptionSchema,
  HighlightResultMapSchema: [
    { '[string]': 'HighlightResultSchema' },
    '@',
    'Surround words that match the query with HTML tags for highlighting.',
  ],
  HighlightResultSchema:
    'HighlightResultOptionSchema | HighlightResultMapSchema | HighlightResultArraySchema',
  HighlightResultArraySchema: [
    'HighlightResultSchema[]',
    '@',
    'Surround words that match the query with HTML tags for highlighting.',
  ],
}).export().HighlightResultMapSchema

export type HighlightResultMap = typeof HighlightResultMapSchema.infer

export const HighlightResultSchema = scope({
  HighlightResultOptionSchema: HighlightResultOptionSchema,
  HighlightResultMapSchema: [
    { '[string]': 'HighlightResultSchema' },
    '@',
    'Surround words that match the query with HTML tags for highlighting.',
  ],
  HighlightResultSchema:
    'HighlightResultOptionSchema | HighlightResultMapSchema | HighlightResultArraySchema',
  HighlightResultArraySchema: [
    'HighlightResultSchema[]',
    '@',
    'Surround words that match the query with HTML tags for highlighting.',
  ],
}).export().HighlightResultSchema

export type HighlightResult = typeof HighlightResultSchema.infer

export const HighlightResultArraySchema = scope({
  HighlightResultOptionSchema: HighlightResultOptionSchema,
  HighlightResultMapSchema: [
    { '[string]': 'HighlightResultSchema' },
    '@',
    'Surround words that match the query with HTML tags for highlighting.',
  ],
  HighlightResultSchema:
    'HighlightResultOptionSchema | HighlightResultMapSchema | HighlightResultArraySchema',
  HighlightResultArraySchema: [
    'HighlightResultSchema[]',
    '@',
    'Surround words that match the query with HTML tags for highlighting.',
  ],
}).export().HighlightResultArraySchema

export type HighlightResultArray = typeof HighlightResultArraySchema.infer

export const SnippetResultOptionSchema = type({
  value: HighlightedValueSchema,
  matchLevel: MatchLevelSchema,
  '+': 'reject',
}).describe('Snippets that show the context around a matching search query.')

export type SnippetResultOption = typeof SnippetResultOptionSchema.infer

export const SnippetResultMapSchema = scope({
  SnippetResultOptionSchema: SnippetResultOptionSchema,
  SnippetResultMapSchema: [
    { '[string]': 'SnippetResultSchema' },
    '@',
    'Snippets that show the context around a matching search query.',
  ],
  SnippetResultSchema:
    'SnippetResultOptionSchema | SnippetResultMapSchema | SnippetResultArraySchema',
  SnippetResultArraySchema: [
    'SnippetResultSchema[]',
    '@',
    'Snippets that show the context around a matching search query.',
  ],
}).export().SnippetResultMapSchema

export type SnippetResultMap = typeof SnippetResultMapSchema.infer

export const SnippetResultSchema = scope({
  SnippetResultOptionSchema: SnippetResultOptionSchema,
  SnippetResultMapSchema: [
    { '[string]': 'SnippetResultSchema' },
    '@',
    'Snippets that show the context around a matching search query.',
  ],
  SnippetResultSchema:
    'SnippetResultOptionSchema | SnippetResultMapSchema | SnippetResultArraySchema',
  SnippetResultArraySchema: [
    'SnippetResultSchema[]',
    '@',
    'Snippets that show the context around a matching search query.',
  ],
}).export().SnippetResultSchema

export type SnippetResult = typeof SnippetResultSchema.infer

export const SnippetResultArraySchema = scope({
  SnippetResultOptionSchema: SnippetResultOptionSchema,
  SnippetResultMapSchema: [
    { '[string]': 'SnippetResultSchema' },
    '@',
    'Snippets that show the context around a matching search query.',
  ],
  SnippetResultSchema:
    'SnippetResultOptionSchema | SnippetResultMapSchema | SnippetResultArraySchema',
  SnippetResultArraySchema: [
    'SnippetResultSchema[]',
    '@',
    'Snippets that show the context around a matching search query.',
  ],
}).export().SnippetResultArraySchema

export type SnippetResultArray = typeof SnippetResultArraySchema.infer

export const MatchedGeoLocationSchema = type({
  'lat?': type('number').describe('Latitude of the matched location.'),
  'lng?': type('number').describe('Longitude of the matched location.'),
  'distance?': type('number.integer').describe(
    'Distance between the matched location and the search location (in meters).',
  ),
})

export type MatchedGeoLocation = typeof MatchedGeoLocationSchema.infer

export const PersonalizationSchema = type({
  'filtersScore?': type('number.integer').describe('The score of the filters.'),
  'rankingScore?': type('number.integer').describe('The score of the ranking.'),
  'score?': type('number.integer').describe('The score of the event.'),
})

export type Personalization = typeof PersonalizationSchema.infer

export const RankingInfoSchema = type({
  'filters?': type('number.integer >= 0').describe('Whether a filter matched the query.'),
  firstMatchedWord: type('number.integer >= 0').describe(
    'Position of the first matched word in the best matching attribute of the record.',
  ),
  geoDistance: type('number.integer >= 0').describe(
    'Distance between the geo location in the search query and the best matching geo location in the record, divided by the geo precision (in meters).',
  ),
  'geoPrecision?': type('number.integer >= 1').describe(
    'Precision used when computing the geo distance, in meters.',
  ),
  'matchedGeoLocation?': MatchedGeoLocationSchema,
  'personalization?': PersonalizationSchema,
  nbExactWords: type('number.integer >= 0').describe('Number of exactly matched words.'),
  nbTypos: type('number.integer >= 0').describe(
    'Number of typos encountered when matching the record.',
  ),
  'promoted?': type('boolean').describe('Whether the record was promoted by a rule.'),
  'proximityDistance?': type('number.integer >= 0').describe(
    'Number of words between multiple matches in the query plus 1. For single word queries, `proximityDistance` is 0.',
  ),
  userScore: type('number.integer').describe(
    'Overall ranking of the record, expressed as a single integer. This attribute is internal.',
  ),
  'words?': type('number.integer >= 1').describe('Number of matched words.'),
  'promotedByReRanking?': type('boolean').describe('Whether the record is re-ranked.'),
  '+': 'reject',
}).describe("Object with detailed information about the record's ranking.")

export type RankingInfo = typeof RankingInfoSchema.infer

export const DistinctSeqIDSchema = type('number.integer')

export type DistinctSeqID = typeof DistinctSeqIDSchema.infer

export const HitSchema = type({
  objectID: ObjectIDSchema,
  '_highlightResult?': HighlightResultMapSchema,
  '_snippetResult?': SnippetResultMapSchema,
  '_rankingInfo?': RankingInfoSchema,
  '_distinctSeqID?': DistinctSeqIDSchema,
  '+': 'delete',
}).describe(
  'Search result.\n\nA hit is a record from your index, augmented with special attributes for highlighting, snippeting, and ranking.\n',
)

export type Hit = typeof HitSchema.infer

export const QueryCategorizationTypeSchema = type(
  "'narrow' | 'broad' | 'ambiguous' | 'none'",
).describe('Classification of the query scope.')

export type QueryCategorizationType = typeof QueryCategorizationTypeSchema.infer

export const CategoryPredictionBinSchema = type(
  "'certain' | 'very high' | 'high' | 'low' | 'very low'",
).describe('Confidence level of the category prediction.')

export type CategoryPredictionBin = typeof CategoryPredictionBinSchema.infer

export const HierarchyPathEntrySchema = type({
  'facetName?': type('string').describe(
    'Facet attribute name at this hierarchy level, for example, `categories.lvl0`.',
  ),
  'facetValue?': type('string').describe('Facet value at this level of the category hierarchy.'),
  'depth?': type('number.integer').describe(
    'Depth level in the category hierarchy, starting at 0.',
  ),
})

export type HierarchyPathEntry = typeof HierarchyPathEntrySchema.infer

export const CategoryPredictionSchema = type({
  'bin?': CategoryPredictionBinSchema,
  'hierarchyPath?': type(HierarchyPathEntrySchema)
    .array()
    .describe('Ordered list of category levels from root to the predicted category.'),
})

export type CategoryPrediction = typeof CategoryPredictionSchema.infer

export const AutoFilteringFilterEntrySchema = type('string | string[]')

export type AutoFilteringFilterEntry = typeof AutoFilteringFilterEntrySchema.infer

export const AutoFilteringResultSchema = type({
  'enabled?': type('boolean').describe('Whether automatic filtering was applied to this query.'),
  'maxDepth?': type('number.integer').describe(
    'Maximum category hierarchy depth used for filtering.',
  ),
  'facetFilters?': type(AutoFilteringFilterEntrySchema)
    .array()
    .describe('Facet filters automatically applied to the query.'),
  'optionalFilters?': type(AutoFilteringFilterEntrySchema)
    .array()
    .describe('Optional filters automatically applied to boost relevant categories.'),
}).describe('Result of automatic filtering applied by Query Categorization.')

export type AutoFilteringResult = typeof AutoFilteringResultSchema.infer

export const QueryCategorizationSchema = type({
  'normalizedQuery?': type('string').describe(
    'Processed and normalized version of the original search query.',
  ),
  'count?': type('number.integer').describe(
    'Number of times this normalized query was observed during the training window.',
  ),
  'type?': QueryCategorizationTypeSchema,
  'categories?': type(CategoryPredictionSchema)
    .array()
    .describe('List of category predictions with confidence levels.'),
  'autofiltering?': AutoFilteringResultSchema,
}).describe(
  'Query Categorization prediction returned by the AI model.\nThis field is empty when the model cannot categorize the query.\nSee [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/).\n',
)

export type QueryCategorization = typeof QueryCategorizationSchema.infer

export const ResponseExtensionsSchema = type({
  'queryCategorization?': QueryCategorizationSchema,
}).describe(
  'AI-generated metadata returned alongside search results.\nPresent when Algolia AI features such as [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) are enabled.\n',
)

export type ResponseExtensions = typeof ResponseExtensionsSchema.infer

export const SearchHitsSchema = type({
  hits: type(HitSchema)
    .array()
    .describe(
      'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
    ),
  'query?': QuerySchema,
  'params?': type('string').describe('URL-encoded string of all search parameters.'),
  'extensions?': ResponseExtensionsSchema,
  '+': 'delete',
})

export type SearchHits = typeof SearchHitsSchema.infer

export const SearchResponseSchema = type(
  type(BaseSearchResponseSchema).and(SearchPaginationSchema),
).and(SearchHitsSchema)

export type SearchResponse = typeof SearchResponseSchema.infer

export const IndexNameSchema = type('string').describe('Index name (case-sensitive).')

export type IndexName = typeof IndexNameSchema.infer

export const SearchTypeDefaultSchema = type("'default'").describe(
  '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
)

export type SearchTypeDefault = typeof SearchTypeDefaultSchema.infer

export const SearchExtensionsQueryCategorizationSchema = type({
  'enableCategoriesRetrieval?': type('boolean').describe(
    'Whether to retrieve category predictions in the response `extensions.queryCategorization` field.',
  ),
  'enableAutoFiltering?': type('boolean').describe(
    'Whether to automatically apply category-based filters and boosts to search results.',
  ),
}).describe(
  'Parameters for the [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) AI feature.',
)

export type SearchExtensionsQueryCategorization =
  typeof SearchExtensionsQueryCategorizationSchema.infer

export const SearchExtensionsSchema = type({
  'queryCategorization?': SearchExtensionsQueryCategorizationSchema,
}).describe(
  'Additional parameters for Algolia AI features.\nUsed to enable [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) and other AI-powered capabilities.\n',
)

export type SearchExtensions = typeof SearchExtensionsSchema.infer

export const SearchForHitsOptionsSchema = type({
  indexName: IndexNameSchema,
  'type?': SearchTypeDefaultSchema,
  'extensions?': SearchExtensionsSchema,
})

export type SearchForHitsOptions = typeof SearchForHitsOptionsSchema.infer

export const SearchForHitsSchema = type(SearchParamsSchema).and(SearchForHitsOptionsSchema)

export type SearchForHits = typeof SearchForHitsSchema.infer

export const FacetQuerySchema = type('string').describe("Text to search inside the facet's values.")

export type FacetQuery = typeof FacetQuerySchema.infer

export const MaxFacetHitsSchema = type('number.integer <= 100').describe(
  'Maximum number of facet values to return when [searching for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).',
)

export type MaxFacetHits = typeof MaxFacetHitsSchema.infer

export const SearchTypeFacetSchema = type("'facet'").describe(
  '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
)

export type SearchTypeFacet = typeof SearchTypeFacetSchema.infer

export const SearchForFacetsOptionsSchema = type({
  facet: type('string').describe('Facet name.'),
  indexName: IndexNameSchema,
  'facetQuery?': FacetQuerySchema,
  'maxFacetHits?': MaxFacetHitsSchema,
  type: SearchTypeFacetSchema,
})

export type SearchForFacetsOptions = typeof SearchForFacetsOptionsSchema.infer

export const SearchForFacetsSchema = type(SearchParamsSchema).and(SearchForFacetsOptionsSchema)

export type SearchForFacets = typeof SearchForFacetsSchema.infer

export const SearchQuerySchema = type(SearchForHitsSchema).or(SearchForFacetsSchema)

export type SearchQuery = typeof SearchQuerySchema.infer

export const SearchStrategySchema = type("'none' | 'stopIfEnoughMatches'").describe(
  'Strategy for multiple search queries:\n\n- `none`. Run all queries.\n- `stopIfEnoughMatches`. Run the queries one by one, stopping as soon as a query matches at least the `hitsPerPage` number of results.\n',
)

export type SearchStrategy = typeof SearchStrategySchema.infer

export const SearchForFacetValuesResponseSchema = type({
  facetHits: type(
    type({
      value: type('string').describe('Facet value.'),
      highlighted: HighlightedValueSchema,
      count: type('number.integer').describe(
        'Number of records with this facet value. [The count may be approximated](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Matching facet values.'),
  exhaustiveFacetsCount: type('boolean').describe(
    'Whether the facet count is exhaustive (true) or approximate (false).\nFor more information, see [Why are my facet and hit counts not accurate](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).\n',
  ),
  'processingTimeMS?': ProcessingTimeMSSchema,
  '+': 'reject',
})

export type SearchForFacetValuesResponse = typeof SearchForFacetValuesResponseSchema.infer

export const SearchResponsePartialSchema = type(
  type(BaseSearchResponseSchema).and(SearchPaginationSchema),
)
  .and(
    type({
      'hits?': type(HitSchema)
        .array()
        .describe(
          'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
        ),
      'query?': QuerySchema,
      'params?': type('string').describe('URL-encoded string of all search parameters.'),
      'extensions?': ResponseExtensionsSchema,
      '+': 'delete',
    }),
  )
  .describe(
    'Partial search response returned when the `responseFields` parameter excludes\nfields like `hits`. Contains all possible search response properties but\nnone are required, so it acts as an unconditional fallback during oneOf\ndeserialization.\n',
  )

export type SearchResponsePartial = typeof SearchResponsePartialSchema.infer

export const SearchResultSchema = type(
  type(SearchResponseSchema).or(SearchForFacetValuesResponseSchema),
).or(SearchResponsePartialSchema)

export type SearchResult = typeof SearchResultSchema.infer

export const CursorSchema = type({
  'cursor?': type('string').describe(
    'Cursor to get the next page of the response.\n\nThe parameter must match the value returned in the response of a previous request.\nThe last page of the response does not return a `cursor` attribute.\n',
  ),
  '+': 'reject',
})

export type Cursor = typeof CursorSchema.infer

export const BrowseParamsObjectSchema = type(SearchParamsObjectSchema).and(CursorSchema)

export type BrowseParamsObject = typeof BrowseParamsObjectSchema.infer

export const BrowseParamsSchema = type(BrowseParamsObjectSchema).or(SearchParamsStringSchema)

export type BrowseParams = typeof BrowseParamsSchema.infer

export const BrowsePaginationSchema = type({
  'page?': PageSchema,
  'nbHits?': NbHitsSchema,
  'nbPages?': NbPagesSchema,
  'hitsPerPage?': HitsPerPageSchema,
  '+': 'reject',
})

export type BrowsePagination = typeof BrowsePaginationSchema.infer

export const BrowseResponseSchema = type(
  type(type(BaseSearchResponseSchema).and(BrowsePaginationSchema)).and(SearchHitsSchema),
).and(CursorSchema)

export type BrowseResponse = typeof BrowseResponseSchema.infer

export const CreatedAtSchema = type('string').describe(
  'Date and time when the object was created, in RFC 3339 format.',
)

export type CreatedAt = typeof CreatedAtSchema.infer

export const TaskIDSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe(
    "Unique identifier of a task.\n\nA successful API response means that a task was added to a queue.\nIt might not run immediately.\nYou can check the task's progress with the [`task` operation](https://www.algolia.com/doc/rest-api/search/get-task) and this task ID.\n",
  )

export type TaskID = typeof TaskIDSchema.infer

export const DeletedAtSchema = type('string').describe(
  'Date and time when the object was deleted, in RFC 3339 format.',
)

export type DeletedAt = typeof DeletedAtSchema.infer

export const UpdatedAtSchema = type('string').describe(
  'Date and time when the object was updated, in RFC 3339 format.',
)

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const DeleteByParamsSchema = type({
  'facetFilters?': FacetFiltersSchema,
  'filters?': FiltersSchema,
  'numericFilters?': NumericFiltersSchema,
  'tagFilters?': TagFiltersSchema,
  'aroundLatLng?': AroundLatLngSchema,
  'aroundRadius?': AroundRadiusSchema,
  'insideBoundingBox?': InsideBoundingBoxSchema,
  'insidePolygon?': InsidePolygonSchema,
  '+': 'reject',
})

export type DeleteByParams = typeof DeleteByParamsSchema.infer

export const UpdatedAtResponseSchema = type({
  taskID: TaskIDSchema,
  updatedAt: UpdatedAtSchema,
  '+': 'reject',
}).describe('Response, taskID, and update timestamp.')

export type UpdatedAtResponse = typeof UpdatedAtResponseSchema.infer

export const ActionSchema = type(
  "'addObject' | 'updateObject' | 'partialUpdateObject' | 'partialUpdateObjectNoCreate' | 'deleteObject' | 'delete' | 'clear'",
).describe(
  'Which indexing operation to perform:\n\n- `addObject`: adds records to an index.\n   Equivalent to the "Add a new record (with auto-generated object ID)" operation.\n- `updateObject`: adds or replaces records in an index.\n   Equivalent to the "Add or replace a record" operation.\n- `partialUpdateObject`: adds or updates attributes within records.\n   Equivalent to the "Add or update attributes" operation with the `createIfNoExists` parameter set to true.\n   (If a record with the specified `objectID` doesn\'t exist in the specified index, this action adds the record to the index).\n- `partialUpdateObjectNoCreate`: same as `partialUpdateObject`, but with `createIfNoExists` set to false.\n   (A record isn\'t added to the index if its `objectID` doesn\'t exist).\n- `deleteObject`: delete records from an index.\n  Equivalent to the "Delete a record" operation.\n- `delete`. Delete an index. Equivalent to the "Delete an index" operation.\n- `clear`: delete all records from an index. Equivalent to the "Delete all records from an index operation".\n',
)

export type Action = typeof ActionSchema.infer

export const BatchWriteParamsSchema = type({
  requests: type(
    type({
      action: ActionSchema,
      body: type({}).describe('Operation arguments (varies with specified `action`).'),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).describe('Batch parameters.')

export type BatchWriteParams = typeof BatchWriteParamsSchema.infer

export const ObjectIDsSchema = type('string[]').describe('Unique record identifiers.')

export type ObjectIDs = typeof ObjectIDsSchema.infer

export const BatchResponseSchema = type({
  taskID: TaskIDSchema,
  objectIDs: ObjectIDsSchema,
  '+': 'reject',
})

export type BatchResponse = typeof BatchResponseSchema.infer

export const BaseIndexSettingsSchema = type({
  'attributesForFaceting?': type('string[]').describe(
    'Attributes used for [faceting](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting).\n\nFacets are attributes that let you categorize search results.\nThey can be used for filtering search results.\nBy default, no attribute is used for faceting.\nAttribute names are case-sensitive.\n\n**Modifiers**\n\n- `filterOnly("ATTRIBUTE")`.\n  Allows the attribute to be used as a filter but doesn\'t evaluate the facet values.\n\n- `searchable("ATTRIBUTE")`.\n  Allows searching for facet values.\n\n- `afterDistinct("ATTRIBUTE")`.\n  Evaluates the facet count _after_ deduplication with `distinct`.\n  This ensures accurate facet counts.\n  You can apply this modifier to searchable facets: `afterDistinct(searchable(ATTRIBUTE))`.\n',
  ),
  'replicas?': type('string[]').describe(
    'Creates [replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas).\n\nReplicas are copies of a primary index with the same records but different settings, synonyms, or rules.\nIf you want to offer a different ranking or sorting of your search results, you\'ll use replica indices.\nAll index operations on a primary index are automatically forwarded to its replicas.\nTo add a replica index, you must provide the complete set of replicas to this parameter.\nIf you omit a replica from this list, the replica turns into a regular, standalone index that will no longer be synced with the primary index.\n\n**Modifier**\n\n- `virtual("REPLICA")`.\n  Create a virtual replica,\n  Virtual replicas don\'t increase the number of records and are optimized for [Relevant sorting](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n',
  ),
  'paginationLimitedTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data <= 20000n || ctx.mustBe('at most 20000'))
    .describe(
      "Maximum number of search results that can be obtained through pagination.\n\nHigher pagination limits might slow down your search.\nFor pagination limits above 1,000, the sorting of results beyond the 1,000th hit can't be guaranteed.\n",
    ),
  'unretrievableAttributes?': type('string[]').describe(
    "Attributes that can't be retrieved at query time.\n\nThis can be useful if you want to use an attribute for ranking or to [restrict access](https://www.algolia.com/doc/guides/security/api-keys/how-to/user-restricted-access-to-data),\nbut don't want to include it in the search results.\nAttribute names are case-sensitive.\n",
  ),
  'disableTypoToleranceOnWords?': type('string[]').describe(
    'Creates a list of [words which require exact matches](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#turn-off-typo-tolerance-for-certain-words).\nThis also turns off [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) for the specified words.\n',
  ),
  'attributesToTransliterate?': type('string[]').describe(
    'Attributes, for which you want to support [Japanese transliteration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#japanese-transliteration-and-type-ahead).\n\nTransliteration supports searching in any of the Japanese writing systems.\nTo support transliteration, you must set the indexing language to Japanese.\nAttribute names are case-sensitive.\n',
  ),
  'camelCaseAttributes?': type('string[]').describe(
    'Attributes for which to split [camel case](https://wikipedia.org/wiki/Camel_case) words.\nAttribute names are case-sensitive.\n',
  ),
  'decompoundedAttributes?': type({}).describe(
    'Searchable attributes to which Algolia should apply [word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/how-to/customize-segmentation) (decompounding).\nAttribute names are case-sensitive.\n\nCompound words are formed by combining two or more individual words,\nand are particularly prevalent in Germanic languages—for example, "firefighter".\nWith decompounding, the individual components are indexed separately.\n\nYou can specify different lists for different languages.\nDecompounding is supported for these languages:\nDutch (`nl`), German (`de`), Finnish (`fi`), Danish (`da`), Swedish (`sv`), and Norwegian (`no`).\nDecompounding doesn\'t work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won\'t be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n',
  ),
  'indexLanguages?': type(SupportedLanguageSchema)
    .array()
    .describe(
      "Languages for language-specific processing steps, such as word detection and dictionary settings.\n\n**Always specify an indexing language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
    ),
  'disablePrefixOnAttributes?': type('string[]').describe(
    'Searchable attributes for which you want to turn off [prefix matching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/#adjust-prefix-search).\nAttribute names are case-sensitive.\n',
  ),
  'allowCompressionOfIntegerArray?': type('boolean').describe(
    'Whether arrays with exclusively non-negative integers should be compressed for better performance.\nIf true, the compressed arrays may be reordered.\n',
  ),
  'numericAttributesForFiltering?': type('string[]').describe(
    'Numeric attributes that can be used as [numerical filters](https://www.algolia.com/doc/guides/managing-results/rules/detecting-intent/how-to/applying-a-custom-filter-for-a-specific-query/#numerical-filters).\nAttribute names are case-sensitive.\n\nBy default, all numeric attributes are available as numerical filters.\nFor faster indexing, reduce the number of numeric attributes.\n\nTo turn off filtering for all numeric attributes, specify an attribute that doesn\'t exist in your index, such as `NO_NUMERIC_FILTERING`.\n\n**Modifier**\n\n- `equalOnly("ATTRIBUTE")`.\n  Support only filtering based on equality comparisons `=` and `!=`.\n',
  ),
  'separatorsToIndex?': type('string').describe(
    'Control which non-alphanumeric characters are indexed.\n\nBy default, Algolia ignores [non-alphanumeric characters](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes/#handling-non-alphanumeric-characters) like hyphen (`-`), plus (`+`), and parentheses (`(`,`)`).\nTo include such characters, define them with `separatorsToIndex`.\n\nSeparators are all non-letter characters except spaces and currency characters, such as $€£¥.\n\nWith `separatorsToIndex`, Algolia treats separator characters as separate words.\nFor example, in a search for "Disney+", Algolia considers "Disney" and "+" as two separate words.\n',
  ),
  'searchableAttributes?': type('string[]').describe(
    'Attributes used for searching. Attribute names are case-sensitive.\n\nBy default, all attributes are searchable and the [Attribute](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#attribute) ranking criterion is turned off.\nWith a non-empty list, Algolia only returns results with matches in the selected attributes.\nIn addition, the Attribute ranking criterion is turned on: matches in attributes that are higher in the list of `searchableAttributes` rank first.\nTo make matches in two attributes rank equally, include them in a comma-separated string, such as `"title,alternate_title"`.\nAttributes with the same priority are always unordered.\n\nFor more information, see [Searchable attributes](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/setting-searchable-attributes).\n\n**Modifier**\n\n- `unordered("ATTRIBUTE")`.\n  Ignore the position of a match within the attribute.\n\nWithout a modifier, matches at the beginning of an attribute rank higher than matches at the end.\n',
  ),
  'userData?': UserDataSchema,
  'customNormalization?': type({ '[string]': type({ '[string]': 'string' }) }).describe(
    "Characters and their normalized replacements.\nThis overrides Algolia's default [normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization).\n",
  ),
  'attributeForDistinct?': type('string').describe(
    'Attribute that should be used to establish groups of results.\nAttribute names are case-sensitive.\n\nAll records with the same value for this attribute are considered a group.\nYou can combine `attributeForDistinct` with the `distinct` search parameter to control\nhow many items per group are included in the search results.\n\nIf you want to use the same attribute also for faceting, use the `afterDistinct` modifier of the `attributesForFaceting` setting.\nThis applies faceting _after_ deduplication, which will result in accurate facet counts.\n',
  ),
  'maxFacetHits?': MaxFacetHitsSchema,
  'keepDiacriticsOnCharacters?': type('string').describe(
    'Characters for which diacritics should be preserved.\n\nBy default, Algolia removes diacritics from letters.\nFor example, `é` becomes `e`. If this causes issues in your search,\nyou can specify characters that should keep their diacritics.\n',
  ),
  'customRanking?': type('string[]').describe(
    'Attributes to use as [custom ranking](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking).\nAttribute names are case-sensitive.\n\nThe custom ranking attributes decide which items are shown first if the other ranking criteria are equal.\n\nRecords with missing values for your selected custom ranking attributes are always sorted last.\nBoolean attributes are sorted based on their alphabetical order.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nIf you use two or more custom ranking attributes,\n[reduce the precision](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking/how-to/controlling-custom-ranking-metrics-precision) of your first attributes,\nor the other attributes will never be applied.\n',
  ),
  '+': 'reject',
})

export type BaseIndexSettings = typeof BaseIndexSettingsSchema.infer

export const IndexSettingsSchema = type(BaseIndexSettingsSchema)
  .and(IndexSettingsAsSearchParamsSchema)
  .describe('Index settings.')

export type IndexSettings = typeof IndexSettingsSchema.infer

export const WithPrimarySchema = type({
  'primary?': type('string').describe(
    'Replica indices only: the name of the primary index for this replica.\n',
  ),
  '+': 'reject',
})

export type WithPrimary = typeof WithPrimarySchema.infer

export const SettingsResponseSchema = type(IndexSettingsSchema).and(WithPrimarySchema)

export type SettingsResponse = typeof SettingsResponseSchema.infer

export const SynonymTypeSchema = type(
  "'synonym' | 'onewaysynonym' | 'altcorrection1' | 'altcorrection2' | 'placeholder' | 'oneWaySynonym' | 'altCorrection1' | 'altCorrection2'",
).describe('Synonym type.')

export type SynonymType = typeof SynonymTypeSchema.infer

export const SynonymHitSchema = type({
  objectID: type('string').describe('Unique identifier of a synonym object.'),
  type: SynonymTypeSchema,
  'synonyms?': type('string[]').describe('Words or phrases considered equivalent.'),
  'input?': type('string').describe(
    'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
  ),
  'word?': type('string').describe(
    'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
  ),
  'corrections?': type('string[]').describe('Words to be matched in records.'),
  'placeholder?': type('string').describe(
    '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
  ),
  'replacements?': type('string[]').describe(
    'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
  ),
  '+': 'reject',
}).describe('Synonym object.')

export type SynonymHit = typeof SynonymHitSchema.infer

export const IdSchema = type('string').describe('Unique identifier of a synonym object.')

export type Id = typeof IdSchema.infer

export const SynonymHitsSchema = type(SynonymHitSchema).array().describe('Matching synonyms.')

export type SynonymHits = typeof SynonymHitsSchema.infer

export const SearchSynonymsResponseSchema = type({
  hits: SynonymHitsSchema,
  nbHits: NbHitsSchema,
  '+': 'delete',
})

export type SearchSynonymsResponse = typeof SearchSynonymsResponseSchema.infer

export const KeyStringSchema = type('string').describe('API key.')

export type KeyString = typeof KeyStringSchema.infer

export const CreatedAtTimestampSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('Timestamp when the object was created, in milliseconds since the Unix epoch.')

export type CreatedAtTimestamp = typeof CreatedAtTimestampSchema.infer

export const BaseGetApiKeyResponseSchema = type({
  value: KeyStringSchema,
  createdAt: CreatedAtTimestampSchema,
  '+': 'reject',
})

export type BaseGetApiKeyResponse = typeof BaseGetApiKeyResponseSchema.infer

export const AclSchema = type
  .enumerated(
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
  )
  .describe('Access control list permissions.')

export type Acl = typeof AclSchema.infer

export const ApiKeySchema = type({
  acl: type(AclSchema)
    .array()
    .describe(
      "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
    ),
  'description?': type('string').describe(
    'Description of an API key to help you identify this API key.',
  ),
  'indexes?': type('string[]').describe(
    'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
  ),
  'maxHitsPerQuery?': type('number.integer').describe(
    'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
  ),
  'maxQueriesPerIPPerHour?': type('number.integer').describe(
    "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
  ),
  'queryParameters?': type('string').describe(
    'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
  ),
  'referers?': type('string[]').describe(
    'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
  ),
  'validity?': type('number.integer').describe(
    "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
  ),
  '+': 'reject',
}).describe('API key object.')

export type ApiKey = typeof ApiKeySchema.infer

export const GetApiKeyResponseSchema = type(BaseGetApiKeyResponseSchema).and(ApiKeySchema)

export type GetApiKeyResponse = typeof GetApiKeyResponseSchema.infer

export const AddApiKeyResponseSchema = type({
  key: KeyStringSchema,
  createdAt: CreatedAtSchema,
  '+': 'reject',
})

export type AddApiKeyResponse = typeof AddApiKeyResponseSchema.infer

export const RuleIDSchema = type('string').describe('Unique identifier of a rule object.')

export type RuleID = typeof RuleIDSchema.infer

export const AnchoringSchema = type("'is' | 'startsWith' | 'endsWith' | 'contains'").describe(
  'Which part of the search query the pattern should match:\n\n- `startsWith`. The pattern must match the beginning of the query.\n- `endsWith`. The pattern must match the end of the query.\n- `is`. The pattern must match the query exactly.\n- `contains`. The pattern must match anywhere in the query.\n\nEmpty queries are only allowed as patterns with `anchoring: is`.\n',
)

export type Anchoring = typeof AnchoringSchema.infer

export const ContextSchema = type('string')
  .and(/[A-Za-z0-9_-]+/)
  .describe(
    'An additional restriction that only triggers the rule, when the search has the same value as `ruleContexts` parameter.\nFor example, if `context: mobile`, the rule is only triggered when the search request has a matching `ruleContexts: mobile`.\nA rule context must only contain alphanumeric characters.\n',
  )

export type Context = typeof ContextSchema.infer

export const ConditionSchema = type({
  'pattern?': type('string').describe(
    'Query pattern that triggers the rule.\n\nYou can use either a literal string, or a special pattern `{facet:ATTRIBUTE}`, where `ATTRIBUTE` is a facet name.\nThe rule is triggered if the query matches the literal string or a value of the specified facet.\nFor example, with `pattern: {facet:genre}`, the rule is triggered when users search for a genre, such as "comedy".\n',
  ),
  'anchoring?': AnchoringSchema,
  'alternatives?': type('boolean').describe(
    'Whether the pattern should match plurals, synonyms, and typos.',
  ),
  'context?': ContextSchema,
  'filters?': type('string').describe(
    "Filters that trigger the rule.\n\nYou can add filters using the syntax `facet:value` so that the rule is triggered, when the specific filter is selected.\nYou can use `filters` on its own or combine it with the `pattern` parameter.\nYou can't combine multiple filters with `OR` and you can't use numeric filters.\n",
  ),
  '+': 'reject',
})

export type Condition = typeof ConditionSchema.infer

export const EditTypeSchema = type("'remove' | 'replace'").describe('Type of edit.')

export type EditType = typeof EditTypeSchema.infer

export const EditSchema = type({
  'type?': EditTypeSchema,
  'delete?': type('string').describe('Text or patterns to remove from the query string.'),
  'insert?': type('string').describe(
    'Text to be added in place of the deleted text inside the query string.',
  ),
  '+': 'reject',
})

export type Edit = typeof EditSchema.infer

export const ConsequenceQueryObjectSchema = type({
  'remove?': type('string[]').describe('Words to remove from the search query.'),
  'edits?': type(EditSchema).array().describe('Changes to make to the search query.'),
  '+': 'reject',
})

export type ConsequenceQueryObject = typeof ConsequenceQueryObjectSchema.infer

export const ConsequenceQuerySchema = type(ConsequenceQueryObjectSchema)
  .or('string')
  .describe(
    'Replace or edit the search query.\n\nIf `consequenceQuery` is a string, the entire search query is replaced with that string.\nIf `consequenceQuery` is an object, it describes incremental edits made to the query.\n',
  )

export type ConsequenceQuery = typeof ConsequenceQuerySchema.infer

export const AutomaticFacetFilterSchema = type({
  facet: type('string').describe(
    'Facet name to be applied as filter.\nThe name must match placeholders in the `pattern` parameter.\nFor example, with `pattern: {facet:genre}`, `automaticFacetFilters` must be `genre`.\n',
  ),
  'score?': type('number.integer').describe(
    'Filter scores to give different weights to individual filters.',
  ),
  'disjunctive?': type('boolean').describe(
    'Whether the filter is disjunctive or conjunctive.\n\nIf true the filter has multiple matches, multiple occurrences are combined with the logical `OR` operation.\nIf false, multiple occurrences are combined with the logical `AND` operation.\n',
  ),
  '+': 'reject',
}).describe('Filter or optional filter to be applied to the search.')

export type AutomaticFacetFilter = typeof AutomaticFacetFilterSchema.infer

export const AutomaticFacetFiltersSchema = type(type(AutomaticFacetFilterSchema).array())
  .or('string[]')
  .describe(
    'Filter to be applied to the search.\n\nYou can use this to respond to search queries that match a facet value.\nFor example, if users search for "comedy", which matches a facet value of the "genre" facet,\nyou can filter the results to show the top-ranked comedy movies.\n',
  )

export type AutomaticFacetFilters = typeof AutomaticFacetFiltersSchema.infer

export const ParamsSchema = type({
  'query?': ConsequenceQuerySchema,
  'automaticFacetFilters?': AutomaticFacetFiltersSchema,
  'automaticOptionalFacetFilters?': AutomaticFacetFiltersSchema,
  'renderingContent?': RenderingContentSchema,
  '+': 'reject',
}).describe(
  'Parameters to apply to this search.\n\nYou can use all search parameters, plus special `automaticFacetFilters`, `automaticOptionalFacetFilters`, and `query`.\n',
)

export type Params = typeof ParamsSchema.infer

export const ConsequenceParamsSchema = type(
  type(type(BaseSearchParamsWithoutQuerySchema).and(IndexSettingsAsSearchParamsSchema)).and(
    ParamsSchema,
  ),
).and(SearchParamsAllowReRankingSchema)

export type ConsequenceParams = typeof ConsequenceParamsSchema.infer

export const PromotePositionSchema = type('number.integer').describe(
  'Position in the search results where you want to show the promoted records.',
)

export type PromotePosition = typeof PromotePositionSchema.infer

export const PromoteObjectIDsSchema = type({
  objectIDs: type(type(ObjectIDSchema).array())
    .and(type('unknown[] <= 100'))
    .describe(
      'Object IDs of the records you want to promote.\n\nThe records are placed as a group at the `position`.\nFor example, if you want to promote four records to position `0`,\nthey will be the first four search results.\n',
    ),
  position: PromotePositionSchema,
  '+': 'reject',
}).describe('Records to promote.')

export type PromoteObjectIDs = typeof PromoteObjectIDsSchema.infer

export const PromoteObjectIDSchema = type({
  objectID: ObjectIDSchema,
  position: PromotePositionSchema,
  '+': 'reject',
}).describe('Record to promote.')

export type PromoteObjectID = typeof PromoteObjectIDSchema.infer

export const PromoteSchema = type(PromoteObjectIDsSchema).or(PromoteObjectIDSchema)

export type Promote = typeof PromoteSchema.infer

export const ConsequenceSchema = type({
  'params?': ConsequenceParamsSchema,
  'promote?': type(type(PromoteSchema).array())
    .and(type('unknown[] <= 300'))
    .describe(
      'Records you want to pin to a specific position in the search results.\n\nYou can promote up to 300 records, either individually, or as groups of up to 100 records each.\n',
    ),
  'filterPromotes?': type('boolean').describe(
    'Determines whether promoted records must also match active filters for the consequence to apply.\n\nThis ensures user-applied filters take priority and irrelevant matches aren\'t shown.\nFor example, if you promote a record with `color: red` but the user filters for `color: blue`,\nthe "red" record won\'t be shown.\n\n> In the Algolia dashboard, when you use the **Pin an item** consequence, `filterPromotes` appears as the checkbox: **Pinned items must match active filters to be displayed.** For examples, see [Promote results with rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits/#promote-results-matching-active-filters).\n',
  ),
  'hide?': type(
    type(
      type({ objectID: ObjectIDSchema, '+': 'reject' }).describe(
        'Object ID of the record to hide.',
      ),
    ).array(),
  )
    .and(type('unknown[] <= 50'))
    .describe('Records you want to hide from the search results.'),
  'redirect?': type({
    indexName: type('string').describe(
      'Name of the virtual replica index to redirect searches to.',
    ),
    '+': 'reject',
  }).describe(
    'Redirect to a virtual replica index.\n\nThis consequence is only valid for rules with `scope: redirect`.\n',
  ),
  'userData?': type({}).describe(
    "A JSON object with custom data that will be appended to the `userData` array in the response.\nThis object isn't interpreted by the API and is limited to 1&nbsp;kB of minified JSON.\n",
  ),
  '+': 'reject',
}).describe(
  'Effect of the rule.\n\nFor more information, see [Consequences](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#consequences).\n',
)

export type Consequence = typeof ConsequenceSchema.infer

export const TimeRangeSchema = type({
  'from?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp when the rule should start to be active, measured in seconds since the Unix epoch.',
    ),
  'until?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp when the rule should stop to be active, measured in seconds since the Unix epoch.',
    ),
  '+': 'reject',
})

export type TimeRange = typeof TimeRangeSchema.infer

export const RuleSchema = type({
  objectID: RuleIDSchema,
  'conditions?': type(type(ConditionSchema).array())
    .and(type('0 <= unknown[] <= 25'))
    .describe(
      "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
    ),
  consequence: ConsequenceSchema,
  'description?': type('string').describe(
    "Description of the rule's purpose to help you distinguish between different rules.",
  ),
  'enabled?': type('boolean').describe('Whether the rule is active.'),
  'validity?': type(TimeRangeSchema).array().describe('Time periods when the rule is active.'),
  'tags?': 'string[]',
  'scope?': 'string',
  'condition?': ConditionSchema.describe(
    'Legacy field for a single condition. This field is maintained for backward compatibility \nwith older rules but should not be used in new implementations.\n',
  ),
  '+': 'reject',
}).describe('Rule object.')

export type Rule = typeof RuleSchema.infer

export const ParametersQuerySchema = type('string').describe('Search query for rules.')

export type ParametersQuery = typeof ParametersQuerySchema.infer

export const ParametersPageSchema = type('number.integer >= 0').describe(
  'Requested page of the API response.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
)

export type ParametersPage = typeof ParametersPageSchema.infer

export const ParametersHitsPerPageSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).describe(
  'Maximum number of hits per page.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
)

export type ParametersHitsPerPage = typeof ParametersHitsPerPageSchema.infer

export const DictionaryTypeSchema = type("'plurals' | 'stopwords' | 'compounds'")

export type DictionaryType = typeof DictionaryTypeSchema.infer

export const DictionaryActionSchema = type("'addEntry' | 'deleteEntry'").describe(
  'Actions to perform.',
)

export type DictionaryAction = typeof DictionaryActionSchema.infer

export const DictionaryEntryStateSchema = type("'enabled' | 'disabled'").describe(
  'Whether a dictionary entry is active.',
)

export type DictionaryEntryState = typeof DictionaryEntryStateSchema.infer

export const DictionaryEntryTypeSchema = type("'custom' | 'standard'").describe(
  'Whether a dictionary entry is provided by Algolia (standard), or has been added by you (custom).',
)

export type DictionaryEntryType = typeof DictionaryEntryTypeSchema.infer

export const DictionaryEntrySchema = type({
  objectID: type('string').describe('Unique identifier for the dictionary entry.'),
  'language?': SupportedLanguageSchema,
  'word?': type('string').describe(
    'Matching dictionary word for `stopwords` and `compounds` dictionaries.',
  ),
  'words?': type('string[]').describe(
    'Matching words in the `plurals` dictionary including declensions.',
  ),
  'decomposition?': type('string[]').describe(
    'Invividual components of a compound word in the `compounds` dictionary.',
  ),
  'state?': DictionaryEntryStateSchema,
  'type?': DictionaryEntryTypeSchema,
  '+': 'delete',
}).describe('Dictionary entry.')

export type DictionaryEntry = typeof DictionaryEntrySchema.infer

export const SearchDictionaryEntriesResponseSchema = type({
  hits: type(DictionaryEntrySchema)
    .array()
    .describe('Dictionary entries matching the search criteria.'),
  page: ParametersPageSchema,
  nbHits: NbHitsSchema,
  nbPages: NbPagesSchema,
  '+': 'reject',
})

export type SearchDictionaryEntriesResponse = typeof SearchDictionaryEntriesResponseSchema.infer

export const StandardEntrySchema = type(
  type({ '[string]': 'boolean' }).describe(
    'Key-value pair of a language ISO code and a boolean value.',
  ),
).or('null')

export type StandardEntry = typeof StandardEntrySchema.infer

export const StandardEntriesSchema = type({
  'plurals?': StandardEntrySchema.describe(
    'Not supported. The API rejects this property with HTTP 400.\nYou cannot turn off the built-in plurals dictionary.\n',
  ),
  'stopwords?': StandardEntrySchema,
  'compounds?': StandardEntrySchema.describe(
    'Not supported. The API rejects this property with HTTP 400.\nYou cannot turn off the built-in compounds dictionary.\n',
  ),
  '+': 'reject',
}).describe(
  'Turn off the built-in Algolia stop words for specific languages.\nOnly `stopwords` is supported.\nThe keys of the `stopwords` object are [language ISO codes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages) of languages with a built-in stop-word dictionary.\n',
)

export type StandardEntries = typeof StandardEntriesSchema.infer

export const DictionaryLanguageSchema = type(
  type({
    'nbCustomEntries?': type('number.integer').describe('Number of custom dictionary entries.'),
    '+': 'reject',
  }).describe("Dictionary type. If `null`, this dictionary type isn't supported for the language."),
).or('null')

export type DictionaryLanguage = typeof DictionaryLanguageSchema.infer

export const LanguagesSchema = type({
  plurals: DictionaryLanguageSchema,
  stopwords: DictionaryLanguageSchema,
  compounds: DictionaryLanguageSchema,
  '+': 'reject',
}).describe('Dictionary language.')

export type Languages = typeof LanguagesSchema.infer

export const UserIDSchema = type('string')
  .and(/^[a-zA-Z0-9 \-*.]+$/)
  .describe('Unique identifier of the user who makes the search request.')

export type UserID = typeof UserIDSchema.infer

export const UserIdSchema = type({
  userID: UserIDSchema,
  clusterName: type('string').describe('Cluster to which the user is assigned.'),
  nbRecords: type('number.integer').describe('Number of records belonging to the user.'),
  dataSize: type('number.integer').describe('Data size used by the user.'),
}).describe('Unique user ID.')

export type UserId = typeof UserIdSchema.infer

export const ClusterNameSchema = type('string').describe('Cluster name.')

export type ClusterName = typeof ClusterNameSchema.infer

export const NbRecordsSchema = type('number.integer').describe('Number of records in the cluster.')

export type NbRecords = typeof NbRecordsSchema.infer

export const DataSizeSchema = type('number.integer').describe(
  'Data size taken by all the users assigned to the cluster.',
)

export type DataSize = typeof DataSizeSchema.infer

export const SourceSchema = type({
  source: type('string').describe('IP address range of the source.'),
  'description?': type('string').describe('Source description.'),
}).describe('Source.')

export type Source = typeof SourceSchema.infer

export const SourcesSchema = type(SourceSchema).array().describe('Sources.')

export type Sources = typeof SourcesSchema.infer

export const LogTypeSchema = type("'all' | 'query' | 'build' | 'error'")

export type LogType = typeof LogTypeSchema.infer

export const TaskStatusSchema = type("'published' | 'notPublished'").describe(
  'Task status, `published` if the task is completed, `notPublished` otherwise.',
)

export type TaskStatus = typeof TaskStatusSchema.infer

export const GetTaskResponseSchema = type({
  status: TaskStatusSchema,
  'pendingTask?': type('boolean').describe(
    "Indicates whether the index has pending tasks. This value is deprecated and always `false`. Don't use it.",
  ),
  '+': 'reject',
})

export type GetTaskResponse = typeof GetTaskResponseSchema.infer

export const OperationTypeSchema = type("'move' | 'copy'").describe(
  'Operation to perform on the index.',
)

export type OperationType = typeof OperationTypeSchema.infer

export const ScopeTypeSchema = type("'settings' | 'synonyms' | 'rules'")

export type ScopeType = typeof ScopeTypeSchema.infer

export const FetchedIndexAbTestTargetSchema = type({
  indexName: type('string').describe(
    'Index name to match. Use `*` to target the entire application.',
  ),
}).describe('A/B test target criteria. Only present for v2 and later tests.')

export type FetchedIndexAbTestTarget = typeof FetchedIndexAbTestTargetSchema.infer

export const FetchedIndexAbTestVariantSchema = type({
  'indexName?': type('string').describe(
    'Index name of the variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
  ),
  percentage: type('number.integer').describe(
    'Percentage of search traffic routed to this variant.',
  ),
  'customSearchParameters?': type('string').describe(
    'URL-encoded custom search parameters applied to this variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
  ),
  'payload?': type('unknown').describe(
    "Type-specific configuration. Only present for v2 and later tests. Shape depends on the parent A/B test's `type`.",
  ),
}).describe('A/B test variant for an index.')

export type FetchedIndexAbTestVariant = typeof FetchedIndexAbTestVariantSchema.infer

export const FetchedIndexAbTestSchema = type({
  id: type('number.integer').describe('A/B test ID.'),
  'version?': type('number.integer').describe(
    'A/B test schema version. Only present for v2 and later tests.',
  ),
  'type?': type('string').describe(
    'A/B test type. Only present for v2 and later tests. Currently always `index-configuration`.',
  ),
  'target?': FetchedIndexAbTestTargetSchema,
  variants: type(FetchedIndexAbTestVariantSchema).array().describe('A/B test variants.'),
}).describe('A/B test metadata. Only present if the index is part of an active A/B test.')

export type FetchedIndexAbTest = typeof FetchedIndexAbTestSchema.infer

export const FetchedIndexSchema = type({
  name: type('string').describe('Index name.'),
  createdAt: type('string').describe(
    'Index creation date. An empty string means that the index has no records.',
  ),
  updatedAt: UpdatedAtSchema,
  entries: type('number.integer').describe('Number of records contained in the index.'),
  dataSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of bytes of the index in minified format.'),
  fileSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of bytes of the index binary file.'),
  lastBuildTimeS: type('number.integer').describe('Last build time.'),
  numberOfPendingTasks: type('number.integer').describe(
    'Number of pending indexing operations. This value is deprecated and should not be used.',
  ),
  pendingTask: type('boolean').describe(
    'A boolean which says whether the index has pending tasks. This value is deprecated and should not be used.',
  ),
  'primary?': type('string').describe(
    'Only present if the index is a replica. Contains the name of the related primary index.',
  ),
  'replicas?': type('string[]').describe(
    'Only present if the index is a primary index with replicas. Contains the names of all linked replicas.',
  ),
  'virtual?': type('boolean').describe(
    'Only present if the index is a [virtual replica](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-an-index-alphabetically/#virtual-replicas).',
  ),
  'abTest?': FetchedIndexAbTestSchema,
  'sourceABTest?': type('string').describe(
    'Name of the index that owns the A/B test configuration. Only present when this index participates in an A/B test configured on another index.',
  ),
  '+': 'reject',
})

export type FetchedIndex = typeof FetchedIndexSchema.infer

export const ListIndicesResponseSchema = type({
  items: type(FetchedIndexSchema).array().describe('All indices in your Algolia application.'),
  'nbPages?': type('number.integer').describe('Number of pages.'),
  '+': 'reject',
})

export type ListIndicesResponse = typeof ListIndicesResponseSchema.infer

export const ApiKeyOperationSchema = type("'add' | 'delete' | 'update'")

export type ApiKeyOperation = typeof ApiKeyOperationSchema.infer

export const SecuredApiKeyRestrictionsSchema = type({
  'searchParams?': SearchParamsObjectSchema,
  'filters?': type('string').describe(
    'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
  ),
  'validUntil?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
    ),
  'restrictIndices?': type('string[]').describe(
    'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
  ),
  'restrictSources?': type('string').describe(
    'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
  ),
  'userToken?': type('string').describe(
    'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
  ),
  '+': 'reject',
})

export type SecuredApiKeyRestrictions = typeof SecuredApiKeyRestrictionsSchema.infer

export const ReplaceAllObjectsResponseSchema = type({
  copyOperationResponse: UpdatedAtResponseSchema.describe(
    'The response of the `operationIndex` request for the `copy` operation.',
  ),
  batchResponses: type(BatchResponseSchema)
    .array()
    .describe('The response of the `batch` request(s).'),
  moveOperationResponse: UpdatedAtResponseSchema.describe(
    'The response of the `operationIndex` request for the `move` operation.',
  ),
  '+': 'reject',
})

export type ReplaceAllObjectsResponse = typeof ReplaceAllObjectsResponseSchema.infer

export const RunIDSchema = type('string').describe(
  'Universally unique identifier (UUID) of a task run.',
)

export type RunID = typeof RunIDSchema.infer

export const EventIDSchema = type('string').describe(
  'Universally unique identifier (UUID) of an event.',
)

export type EventID = typeof EventIDSchema.infer

export const EventStatusSchema = type(
  "'created' | 'started' | 'retried' | 'failed' | 'succeeded' | 'critical' | null",
)

export type EventStatus = typeof EventStatusSchema.infer

export const EventTypeSchema = type("'fetch' | 'record' | 'log' | 'transform'")

export type EventType = typeof EventTypeSchema.infer

export const PublishedAtSchema = type('string').describe(
  'Date and time when the resource was published, in RFC 3339 format.',
)

export type PublishedAt = typeof PublishedAtSchema.infer

export const EventSchema = type({
  eventID: EventIDSchema,
  runID: RunIDSchema,
  status: EventStatusSchema,
  type: EventTypeSchema,
  batchSize: type('number.integer >= 0 & number.integer % 1').describe(
    'The extracted record batch size.',
  ),
  'data?': 'unknown | null',
  publishedAt: PublishedAtSchema,
  '+': 'reject',
}).describe('An event describe a step of the task execution flow.')

export type Event = typeof EventSchema.infer

export const CreatedAt2Schema = type('string').describe(
  'Date and time when the resource was created, in RFC 3339 format.',
)

export type CreatedAt2 = typeof CreatedAt2Schema.infer

export const WatchResponseSchema = type({
  runID: RunIDSchema,
  'eventID?': EventIDSchema,
  'data?': type(type({}))
    .array()
    .describe(
      'This field is always null when used with the Push endpoint.\nWhen used for a source discover or source validate run, it will include the sampled data of the source.\n',
    ),
  'events?': type(EventSchema)
    .array()
    .describe('in case of error, observability events will be added to the response.'),
  'message?': type('string').describe(
    'a message describing the outcome of the operation that has been ran (push, discover or validate) run.',
  ),
  'createdAt?': CreatedAt2Schema,
  '+': 'reject',
})

export type WatchResponse = typeof WatchResponseSchema.infer

export const ReplaceAllObjectsWithTransformationResponseSchema = type({
  copyOperationResponse: UpdatedAtResponseSchema.describe(
    'The response of the `operationIndex` request for the `copy` operation.',
  ),
  watchResponses: type(WatchResponseSchema)
    .array()
    .describe('The response of the `push` request(s).'),
  moveOperationResponse: UpdatedAtResponseSchema.describe(
    'The response of the `operationIndex` request for the `move` operation.',
  ),
  '+': 'reject',
})

export type ReplaceAllObjectsWithTransformationResponse =
  typeof ReplaceAllObjectsWithTransformationResponseSchema.infer

export const PathInPathParamsSchema = type('string')
export const ParametersParamsSchema = type('unknown')
export const IndexNameParamsSchema = type('string')
export const ObjectIDParamsSchema = ObjectIDSchema
export const GetVersionParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const ForwardToReplicasParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ParametersObjectIDParamsSchema = type('string')
export const ReplaceExistingSynonymsParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const KeyStringParamsSchema = type('string')
export const ObjectIDRuleParamsSchema = RuleIDSchema
export const ClearExistingRulesParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const DictionaryNameParamsSchema = DictionaryTypeSchema
export const PageParamsSchema = type('unknown').pipe(
  (data) => (data === 'null' ? null : data),
  type(
    type('unknown').pipe((data, ctx) => {
      for (const branch of [
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        type('unknown')
          .pipe((data) => (data === 'null' ? null : data))
          .to('null'),
      ]) {
        const out = branch(data)
        if (!(out instanceof type.errors)) return out
      }
      return ctx.error('one of the members')
    }),
  ).or('null'),
)
export const HitsPerPageParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const UserIDInHeaderParamsSchema = UserIDSchema
export const UserIDInPathParamsSchema = UserIDSchema

export const CorrelationIDHeaderSchema = type('string')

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
      schema: type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
        'Response, taskID, and deletion timestamp.',
      ),
    },
  },
}
export const UpdatedAtWithObjectIdResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: type({
        'taskID?': TaskIDSchema,
        'updatedAt?': UpdatedAtSchema,
        'objectID?': ObjectIDSchema,
        '+': 'reject',
      }).describe('Response, taskID, unique object identifier, and an update timestamp.'),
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
      schema: type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
        'Response and creation timestamp.',
      ),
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
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: { '~standard': type({ 'parameters?': 'unknown' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: { '~standard': type({ 'parameters?': 'unknown' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: { '~standard': type({ 'parameters?': 'unknown' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const deletePathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: { '~standard': type({ 'parameters?': 'unknown' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const post1IndexesIndexNameQueryHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  json: { '~standard': SearchParamsSchema['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const post1IndexesQueriesHandler = defineHandler({
  json: {
    '~standard': type({
      requests: type(SearchQuerySchema).array(),
      'strategy?': SearchStrategySchema,
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({ results: type(SearchResultSchema).array(), '+': 'reject' })['~standard'],
  },
})

export const post1IndexesIndexNameFacetsFacetNameQueryHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', facetName: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'params?': ParamsAsStringSchema,
      'facetQuery?': FacetQuerySchema,
      'maxFacetHits?': MaxFacetHitsSchema,
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': SearchForFacetValuesResponseSchema['~standard'] },
})

export const post1IndexesIndexNameBrowseHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  json: { '~standard': BrowseParamsSchema['~standard'] },
  response: { '~standard': BrowseResponseSchema['~standard'] },
})

export const post1IndexesIndexNameHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      createdAt: CreatedAtSchema,
      taskID: TaskIDSchema,
      'objectID?': ObjectIDSchema,
      '+': 'reject',
    })['~standard'],
  },
})

export const delete1IndexesIndexNameHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  response: {
    '~standard': type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
      'Response, taskID, and deletion timestamp.',
    )['~standard'],
  },
})

export const get1IndexesIndexNameObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: ObjectIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'attributesToRetrieve?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({}).describe('The requested record.')['~standard'] },
})

export const put1IndexesIndexNameObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: ObjectIDSchema })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'taskID?': TaskIDSchema,
      'updatedAt?': UpdatedAtSchema,
      'objectID?': ObjectIDSchema,
      '+': 'reject',
    }).describe('Response, taskID, unique object identifier, and an update timestamp.')[
      '~standard'
    ],
  },
})

export const delete1IndexesIndexNameObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: ObjectIDSchema })['~standard'] },
  response: {
    '~standard': type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
      'Response, taskID, and deletion timestamp.',
    )['~standard'],
  },
})

export const post1IndexesIndexNameDeleteByQueryHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  json: { '~standard': DeleteByParamsSchema['~standard'] },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const post1IndexesIndexNameClearHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const post1IndexesIndexNameObjectIDPartialHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: ObjectIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({}).describe('Attributes to update.')['~standard'] },
  response: {
    '~standard': type({
      'taskID?': TaskIDSchema,
      'updatedAt?': UpdatedAtSchema,
      'objectID?': ObjectIDSchema,
      '+': 'reject',
    }).describe('Response, taskID, unique object identifier, and an update timestamp.')[
      '~standard'
    ],
  },
})

export const post1IndexesIndexNameBatchHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  json: { '~standard': BatchWriteParamsSchema['~standard'] },
  response: { '~standard': BatchResponseSchema['~standard'] },
})

export const post1IndexesBatchHandler = defineHandler({
  json: {
    '~standard': type({
      requests: type(
        type({
          action: ActionSchema,
          'body?': type({}).describe('Operation arguments (varies with specified `action`).'),
          indexName: IndexNameSchema,
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }).describe('Batch parameters.')['~standard'],
  },
  response: {
    '~standard': type({
      taskID: type({ '[string]': TaskIDSchema }).describe('Task IDs. One for each index.'),
      objectIDs: ObjectIDsSchema,
      '+': 'reject',
    })['~standard'],
  },
})

export const post1IndexesObjectsHandler = defineHandler({
  json: {
    '~standard': type({
      requests: type(
        type({
          'attributesToRetrieve?': type('string[]').describe(
            'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
          ),
          objectID: type('string').describe('Object ID for the record to retrieve.'),
          indexName: type('string').describe('Index from which to retrieve the records.'),
          '+': 'reject',
        }).describe('Request body for retrieving records.'),
      ).array(),
      '+': 'reject',
    }).describe('Request parameters.')['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type('string').describe('An optional status message.'),
      results: type(
        type(type({}))
          .or('null')
          .describe(
            "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
          ),
      )
        .array()
        .describe('Retrieved records.'),
      '+': 'reject',
    })['~standard'],
  },
})

export const get1IndexesIndexNameSettingsHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'getVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SettingsResponseSchema['~standard'] },
})

export const put1IndexesIndexNameSettingsHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IndexSettingsSchema['~standard'] },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const get1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: 'string' })['~standard'] },
  response: { '~standard': SynonymHitSchema['~standard'] },
})

export const put1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': SynonymHitSchema['~standard'] },
  response: {
    '~standard': type({
      taskID: TaskIDSchema,
      updatedAt: UpdatedAtSchema,
      id: IdSchema,
      '+': 'reject',
    })['~standard'],
  },
})

export const delete1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
      'Response, taskID, and deletion timestamp.',
    )['~standard'],
  },
})

export const post1IndexesIndexNameSynonymsBatchHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceExistingSynonyms?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': SynonymHitsSchema['~standard'] },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const post1IndexesIndexNameSynonymsClearHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const post1IndexesIndexNameSynonymsSearchHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'query?': QuerySchema,
      'type?': SynonymTypeSchema,
      'page?': PageSchema,
      'hitsPerPage?': HitsPerPageSchema,
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': SearchSynonymsResponseSchema['~standard'] },
})

export const get1KeysHandler = defineHandler({
  response: {
    '~standard': type({
      keys: type(GetApiKeyResponseSchema).array().describe('API keys.'),
      '+': 'reject',
    })['~standard'],
  },
})

export const post1KeysHandler = defineHandler({
  json: { '~standard': ApiKeySchema['~standard'] },
  response: { '~standard': AddApiKeyResponseSchema['~standard'] },
})

export const get1KeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': GetApiKeyResponseSchema['~standard'] },
})

export const put1KeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': ApiKeySchema['~standard'] },
  response: {
    '~standard': type({ key: KeyStringSchema, updatedAt: UpdatedAtSchema, '+': 'reject' })[
      '~standard'
    ],
  },
})

export const delete1KeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': type({ deletedAt: DeletedAtSchema, '+': 'reject' })['~standard'] },
})

export const post1KeysKeyRestoreHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': AddApiKeyResponseSchema['~standard'] },
})

export const get1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: RuleIDSchema })['~standard'] },
  response: { '~standard': RuleSchema['~standard'] },
})

export const put1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: RuleIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': RuleSchema['~standard'] },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const delete1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string', objectID: RuleIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const post1IndexesIndexNameRulesBatchHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'clearExistingRules?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type(RuleSchema).array().describe('Rules to add or replace.')['~standard'] },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const post1IndexesIndexNameRulesClearHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const post1IndexesIndexNameRulesSearchHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'query?': ParametersQuerySchema,
      'anchoring?': AnchoringSchema,
      'context?': type('string').describe(
        'Only return rules that match the context (exact match).',
      ),
      'page?': ParametersPageSchema,
      'hitsPerPage?': ParametersHitsPerPageSchema,
      'enabled?': type(
        type('boolean').describe(
          'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
        ),
      ).or('null'),
      '+': 'reject',
    }).describe('Rules search parameters.')['~standard'],
  },
  response: {
    '~standard': type({
      hits: type(RuleSchema).array().describe('Rules that matched the search criteria.'),
      nbHits: type('number.integer').describe('Number of rules that matched the search criteria.'),
      page: type('number.integer').describe('Current page.'),
      nbPages: type('number.integer').describe('Number of pages.'),
      '+': 'reject',
    })['~standard'],
  },
})

export const post1DictionariesDictionaryNameBatchHandler = defineHandler({
  param: { '~standard': type({ dictionaryName: DictionaryTypeSchema })['~standard'] },
  json: {
    '~standard': type({
      'clearExistingDictionaryEntries?': type('boolean').describe(
        'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
      ),
      requests: type(
        type({ action: DictionaryActionSchema, body: DictionaryEntrySchema, '+': 'reject' }),
      )
        .array()
        .describe('List of additions and deletions to your dictionaries.'),
      '+': 'reject',
    }).describe('Request body for updating dictionary entries.')['~standard'],
  },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const post1DictionariesDictionaryNameSearchHandler = defineHandler({
  param: { '~standard': type({ dictionaryName: DictionaryTypeSchema })['~standard'] },
  json: {
    '~standard': type({
      query: QuerySchema,
      'page?': PageSchema,
      'hitsPerPage?': HitsPerPageSchema,
      'language?': SupportedLanguageSchema,
      '+': 'reject',
    }).describe('Search parameter.')['~standard'],
  },
  response: { '~standard': SearchDictionaryEntriesResponseSchema['~standard'] },
})

export const get1DictionariesSettingsHandler = defineHandler({
  response: {
    '~standard': type({ disableStandardEntries: StandardEntriesSchema, '+': 'reject' })[
      '~standard'
    ],
  },
})

export const put1DictionariesSettingsHandler = defineHandler({
  json: {
    '~standard': type({ disableStandardEntries: StandardEntriesSchema, '+': 'reject' }).describe(
      'Turn on or off the built-in Algolia stop words for a specific language.\n',
    )['~standard'],
  },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const get1DictionariesLanguagesHandler = defineHandler({
  response: { '~standard': type({ '[string]': LanguagesSchema })['~standard'] },
})

export const get1ClustersMappingHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'hitsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ userIDs: type(UserIdSchema).array().describe('User IDs.') }).describe(
      'User ID data.',
    )['~standard'],
  },
})

export const post1ClustersMappingHandler = defineHandler({
  header: { '~standard': type({ 'x-algolia-user-id': UserIDSchema })['~standard'] },
  json: {
    '~standard': type({ cluster: ClusterNameSchema, '+': 'reject' }).describe(
      'Assign userID parameters.',
    )['~standard'],
  },
  response: {
    '~standard': type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
      'Response and creation timestamp.',
    )['~standard'],
  },
})

export const post1ClustersMappingBatchHandler = defineHandler({
  header: { '~standard': type({ 'x-algolia-user-id': UserIDSchema })['~standard'] },
  json: {
    '~standard': type({
      cluster: ClusterNameSchema,
      users: type('string[]').describe('User IDs to assign.'),
      '+': 'reject',
    }).describe('Assign userID parameters.')['~standard'],
  },
  response: {
    '~standard': type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
      'Response and creation timestamp.',
    )['~standard'],
  },
})

export const get1ClustersMappingTopHandler = defineHandler({
  response: {
    '~standard': type({
      topUsers: type(type({ '[string]': type(UserIdSchema).array() }))
        .array()
        .describe(
          'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
        ),
    }).describe('User IDs and clusters.')['~standard'],
  },
})

export const get1ClustersMappingUserIDHandler = defineHandler({
  param: { '~standard': type({ userID: UserIDSchema })['~standard'] },
  response: { '~standard': UserIdSchema['~standard'] },
})

export const delete1ClustersMappingUserIDHandler = defineHandler({
  param: { '~standard': type({ userID: UserIDSchema })['~standard'] },
  response: { '~standard': type({ deletedAt: DeletedAtSchema, '+': 'reject' })['~standard'] },
})

export const get1ClustersHandler = defineHandler({
  response: {
    '~standard': type({
      topUsers: type(ClusterNameSchema)
        .array()
        .describe(
          'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
        ),
    }).describe('Clusters.')['~standard'],
  },
})

export const post1ClustersMappingSearchHandler = defineHandler({
  json: {
    '~standard': type({
      query: 'string',
      'clusterName?': ClusterNameSchema,
      'page?': PageSchema,
      'hitsPerPage?': HitsPerPageSchema,
      '+': 'reject',
    }).describe('OK')['~standard'],
  },
  response: {
    '~standard': type({
      hits: type(
        type({
          userID: UserIDSchema,
          clusterName: ClusterNameSchema,
          nbRecords: NbRecordsSchema,
          dataSize: DataSizeSchema,
          objectID: type('string').describe('userID of the requested user. Same as userID.'),
          _highlightResult: type({
            userID: HighlightResultSchema,
            clusterName: HighlightResultSchema,
          }),
        }),
      )
        .array()
        .describe('User objects that match the query.'),
      nbHits: NbHitsSchema,
      page: PageSchema,
      hitsPerPage: ParametersHitsPerPageSchema,
      updatedAt: UpdatedAtSchema,
    }).describe('userIDs data.')['~standard'],
  },
})

export const get1ClustersMappingPendingHandler = defineHandler({
  query: {
    '~standard': type({
      'getClusters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      pending: type('boolean').describe(
        'Whether there are clusters undergoing migration, creation, or deletion.',
      ),
      'clusters?': type({ '[string]': 'string[]' }).describe(
        'Cluster pending mapping state: migrating, creating, deleting.\n',
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const get1SecuritySourcesHandler = defineHandler({
  response: { '~standard': SourcesSchema['~standard'] },
})

export const put1SecuritySourcesHandler = defineHandler({
  json: { '~standard': SourcesSchema['~standard'] },
  response: { '~standard': type({ updatedAt: UpdatedAtSchema, '+': 'reject' })['~standard'] },
})

export const post1SecuritySourcesAppendHandler = defineHandler({
  json: { '~standard': SourceSchema['~standard'] },
  response: {
    '~standard': type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
      'Response and creation timestamp.',
    )['~standard'],
  },
})

export const delete1SecuritySourcesSourceHandler = defineHandler({
  param: { '~standard': type({ source: 'string' })['~standard'] },
  response: { '~standard': type({ deletedAt: DeletedAtSchema, '+': 'reject' })['~standard'] },
})

export const get1LogsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
      'indexName?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'type?': LogTypeSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      logs: type(
        type({
          'cid?': type('string').describe(
            "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
          ),
          timestamp: type('string').describe(
            'Date and time of the API request, in RFC 3339 format.',
          ),
          method: type('string').describe('HTTP method of the request.'),
          answer_code: type('string').describe('HTTP status code of the response.'),
          query_body: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Request body.'),
          answer: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Response body.'),
          url: type('string').describe('URL of the API endpoint.'),
          ip: type('string.ip.v4').describe('IP address of the client that performed the request.'),
          query_headers: type('string').describe('Request headers (API keys are obfuscated).'),
          sha1: type('string').describe('SHA1 signature of the log entry.'),
          'nb_api_calls?': type('string').describe('Number of API requests.'),
          processing_time_ms: type('string').describe(
            "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
          ),
          'index?': type('string').describe('Index targeted by the query.'),
          'query_params?': type('string').describe('Query parameters sent with the request.'),
          'query_nb_hits?': type('string').describe(
            'Number of search results (hits) returned for the query.',
          ),
          'inner_queries?': type(
            type({
              'index_name?': type('string').describe('Index targeted by the query.'),
              'user_token?': type('string').describe('A user identifier.'),
              'query_id?': type('string').describe('Unique query identifier.'),
            }),
          )
            .array()
            .describe('Queries performed for the given request.'),
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const get1TaskTaskIDHandler = defineHandler({
  param: {
    '~standard': type({
      taskID: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetTaskResponseSchema['~standard'] },
})

export const get1IndexesIndexNameTaskTaskIDHandler = defineHandler({
  param: {
    '~standard': type({
      indexName: 'string',
      taskID: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetTaskResponseSchema['~standard'] },
})

export const post1IndexesIndexNameOperationHandler = defineHandler({
  param: { '~standard': type({ indexName: 'string' })['~standard'] },
  json: {
    '~standard': type({
      operation: OperationTypeSchema,
      destination: IndexNameSchema,
      'scope?': type(ScopeTypeSchema)
        .array()
        .describe(
          '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
        ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': UpdatedAtResponseSchema['~standard'] },
})

export const get1IndexesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'hitsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListIndicesResponseSchema['~standard'] },
})

export const getWaitForApiKeyHandler = defineHandler({
  query: {
    '~standard': type({
      key: 'string',
      operation: ApiKeyOperationSchema,
      'apiKey?': type({
        acl: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AclSchema).array(),
          )
          .describe(
            "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
          ),
        'description?': type('string').describe(
          'Description of an API key to help you identify this API key.',
        ),
        'indexes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
          ),
        'maxHitsPerQuery?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
          ),
        'maxQueriesPerIPPerHour?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
          ),
        'queryParameters?': type('string').describe(
          'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
        ),
        'referers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
          ),
        'validity?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
          ),
        '+': 'reject',
      }).describe('API key object.'),
    })['~standard'],
  },
  response: { '~standard': GetApiKeyResponseSchema['~standard'] },
})

export const getWaitForTaskHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      taskID: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetTaskResponseSchema['~standard'] },
})

export const getWaitForAppTaskHandler = defineHandler({
  query: {
    '~standard': type({
      taskID: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetTaskResponseSchema['~standard'] },
})

export const getBrowseObjectsHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      browseParams: type(
        type(
          type(
            type(SearchParamsQuerySchema).and(
              type({
                'similarQuery?': SimilarQuerySchema,
                'filters?': FiltersSchema,
                'facetFilters?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(FacetFiltersSchema).array(),
                      ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
                  ),
                'optionalFilters?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(OptionalFiltersSchema).array(),
                      ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
                  ),
                'numericFilters?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(NumericFiltersSchema).array(),
                      ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
                  ),
                'tagFilters?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(TagFiltersSchema).array(),
                      ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
                  ),
                'sumOrFiltersScores?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
                  ),
                'restrictSearchableAttributes?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
                  ),
                'facets?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
                  ),
                'facetingAfterDistinct?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
                  ),
                'page?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0')
                  .describe('Page of search results to retrieve.'),
                'offset?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('Position of the first hit to retrieve.'),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 1000')
                  .describe('Number of hits to retrieve (used in combination with `offset`).'),
                'aroundLatLng?': AroundLatLngSchema,
                'aroundLatLngViaIP?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Whether to obtain the coordinates from the request's IP address."),
                'aroundRadius?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 1')
                        .describe('Maximum search radius around a central location in meters.'),
                      AroundRadiusAllSchema,
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
                  ),
                'aroundPrecision?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe(
                          'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
                        ),
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'from?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              })
                              .describe(
                                'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                              ),
                            'value?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              })
                              .describe(
                                'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                              ),
                          }).describe(
                            'Range object with lower and upper values in meters to define custom ranges.',
                          ),
                        ).array(),
                      ),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
                  ),
                'minimumAroundRadius?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1')
                  .describe(
                    "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
                  ),
                'insideBoundingBox?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string'),
                    type('unknown')
                      .pipe((data) => (data === 'null' ? null : data))
                      .to('null'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type(
                                type('string').pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                }),
                              ).array(),
                            ).and(type('unknown[] == 4')),
                          ),
                        ).array(),
                      )
                      .describe(
                        'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                'insidePolygon?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ).and(type('6 <= unknown[] <= 20000')),
                      ),
                    ).array(),
                  )
                  .describe(
                    'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
                  ),
                'naturalLanguages?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(SupportedLanguageSchema).array(),
                  )
                  .describe(
                    'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
                  ),
                'ruleContexts?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
                  ),
                'personalizationImpact?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 100')
                  .describe(
                    'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
                  ),
                'userToken?': UserTokenSchema,
                'getRankingInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Whether the search response should include detailed ranking information.',
                  ),
                'synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Whether to take into account an index's synonyms for this search."),
                'clickAnalytics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
                  ),
                'analytics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Whether this search will be included in Analytics.'),
                'analyticsTags?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
                  ),
                'percentileComputation?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Whether to include this search when calculating processing-time percentiles.',
                  ),
                'enableABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Whether to enable A/B testing for this search.'),
                '+': 'reject',
              }),
            ),
          ).and(
            type({
              'attributesToRetrieve?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
                ),
              'ranking?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
                ),
              'relevancyStrictness?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
                ),
              'attributesToHighlight?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
                ),
              'attributesToSnippet?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
                ),
              'highlightPreTag?': HighlightPreTagSchema,
              'highlightPostTag?': HighlightPostTagSchema,
              'snippetEllipsisText?': SnippetEllipsisTextSchema,
              'restrictHighlightAndSnippetArrays?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
                ),
              'hitsPerPage?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 1000')
                .describe('Number of hits per page.'),
              'minWordSizefor1Typo?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                ),
              'minWordSizefor2Typos?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                ),
              'typoTolerance?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
                      ),
                    TypoToleranceEnumSchema,
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
                ),
              'allowTyposOnNumericTokens?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
                ),
              'disableTypoToleranceOnAttributes?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
                ),
              'ignorePlurals?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(SupportedLanguageSchema).array(),
                      )
                      .describe(
                        'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
                      ),
                    BooleanStringSchema,
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
                ),
              'removeStopWords?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(SupportedLanguageSchema).array(),
                      )
                      .describe(
                        'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
                      ),
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
                ),
              'queryLanguages?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(SupportedLanguageSchema).array(),
                )
                .describe(
                  "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
                ),
              'decompoundQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
                ),
              'enableRules?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether to enable rules.'),
              'enablePersonalization?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether to enable Personalization.'),
              'queryType?': QueryTypeSchema,
              'removeWordsIfNoResults?': RemoveWordsIfNoResultsSchema,
              'mode?': ModeSchema,
              'semanticSearch?': type({
                'eventSources?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('unknown').pipe((data, ctx) => {
                      for (const branch of [
                        type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
                          ),
                        type('unknown')
                          .pipe((data) => (data === 'null' ? null : data))
                          .to('null'),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    }),
                  ).or('null'),
                ),
              }).describe(
                'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
              ),
              'advancedSyntax?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
                ),
              'optionalWords?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type('string'),
                    type('unknown')
                      .pipe((data) => (data === 'null' ? null : data))
                      .to('null'),
                    type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]')
                      .describe(
                        'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
                ),
              'disableExactOnAttributes?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
                ),
              'exactOnSingleWordQuery?': ExactOnSingleWordQuerySchema,
              'alternativesAsExact?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(AlternativesAsExactSchema).array(),
                )
                .describe(
                  'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
                ),
              'advancedSyntaxFeatures?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(AdvancedSyntaxFeaturesSchema).array(),
                )
                .describe(
                  'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
                ),
              'distinct?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
                      ),
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0 & number.integer <= 4')
                      .describe(
                        "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
                ),
              'replaceSynonymsInHighlight?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
                ),
              'minProximity?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 7')
                .describe(
                  'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
                ),
              'responseFields?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
                ),
              'maxValuesPerFacet?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer <= 1000')
                .describe('Maximum number of facet values to return for each facet.'),
              'sortFacetValuesBy?': SortFacetValuesBySchema,
              'attributeCriteriaComputedByMinProximity?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
                ),
              'attributeCriteriaComputedBy?': AttributeCriteriaComputedBySchema,
              'renderingContent?': type({
                'facetOrdering?': type({
                  'facets?': type({
                    'order?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]')
                      .describe(
                        'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                      ),
                    '+': 'reject',
                  }).describe('Order of facet names.'),
                  'values?': type({
                    '[string]': type({
                      'order?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]')
                        .describe(
                          'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                        ),
                      'sortRemainingBy?': SortRemainingBySchema,
                      'hide?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]')
                        .describe('Hide facet values.'),
                      '+': 'reject',
                    }),
                  }).describe('Order of facet values. One object for each facet.'),
                  '+': 'reject',
                }).describe('Order of facet names and facet values in your UI.'),
                'redirect?': RedirectURLSchema,
                'widgets?': type({
                  'banners?': type('unknown')
                    .pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'image?': type({
                            'urls?': type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(BannerImageUrlSchema).array(),
                            ),
                            'title?': 'string',
                            '+': 'reject',
                          }).describe('Image to show inside a banner.'),
                          'link?': BannerLinkSchema,
                          '+': 'reject',
                        }).describe('Banner with image and link to redirect users.'),
                      ).array(),
                    )
                    .describe('Banners defined in the Merchandising Studio for a given search.'),
                  'resultCard?': type({
                    'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe('Whether to show the Result Card for the current search.'),
                    '+': 'reject',
                  }).describe('Agent Studio Result Card to display for a given search.'),
                  '+': 'reject',
                }).describe(
                  'Widgets returned from any rules that are applied to the current search.',
                ),
                '+': 'reject',
              }).describe(
                'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
              ),
              'enableReRanking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
                ),
              'reRankingApplyFilter?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data, ctx) => {
                      for (const branch of [
                        type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(ReRankingApplyFilterSchema).array(),
                        ),
                        type('string'),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    })
                    .describe(
                      'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
                    ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '+': 'reject',
            }),
          ),
        )
          .and(
            type({
              'allowReRankingOnPersonalization?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
                ),
              '+': 'reject',
            }),
          )
          .describe(
            'Each parameter value, including the `query` must not be larger than 512 bytes.',
          ),
      ).and(CursorSchema),
    })['~standard'],
  },
})

export const getGenerateSecuredApiKeyHandler = defineHandler({
  query: {
    '~standard': type({
      parentApiKey: 'string',
      restrictions: type({
        'searchParams?': type(
          type(
            type(SearchParamsQuerySchema).and(
              type({
                'similarQuery?': SimilarQuerySchema,
                'filters?': FiltersSchema,
                'facetFilters?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(FacetFiltersSchema).array(),
                      ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
                  ),
                'optionalFilters?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(OptionalFiltersSchema).array(),
                      ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
                  ),
                'numericFilters?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(NumericFiltersSchema).array(),
                      ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
                  ),
                'tagFilters?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(TagFiltersSchema).array(),
                      ),
                      type('string'),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
                  ),
                'sumOrFiltersScores?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
                  ),
                'restrictSearchableAttributes?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
                  ),
                'facets?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
                  ),
                'facetingAfterDistinct?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
                  ),
                'page?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0')
                  .describe('Page of search results to retrieve.'),
                'offset?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('Position of the first hit to retrieve.'),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 1000')
                  .describe('Number of hits to retrieve (used in combination with `offset`).'),
                'aroundLatLng?': AroundLatLngSchema,
                'aroundLatLngViaIP?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Whether to obtain the coordinates from the request's IP address."),
                'aroundRadius?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 1')
                        .describe('Maximum search radius around a central location in meters.'),
                      AroundRadiusAllSchema,
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
                  ),
                'aroundPrecision?': type('unknown')
                  .pipe((data, ctx) => {
                    for (const branch of [
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe(
                          'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
                        ),
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'from?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              })
                              .describe(
                                'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                              ),
                            'value?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              })
                              .describe(
                                'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                              ),
                          }).describe(
                            'Range object with lower and upper values in meters to define custom ranges.',
                          ),
                        ).array(),
                      ),
                    ]) {
                      const out = branch(data)
                      if (!(out instanceof type.errors)) return out
                    }
                    return ctx.error('one of the members')
                  })
                  .describe(
                    'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
                  ),
                'minimumAroundRadius?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1')
                  .describe(
                    "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
                  ),
                'insideBoundingBox?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string'),
                    type('unknown')
                      .pipe((data) => (data === 'null' ? null : data))
                      .to('null'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type(
                                type('string').pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                }),
                              ).array(),
                            ).and(type('unknown[] == 4')),
                          ),
                        ).array(),
                      )
                      .describe(
                        'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                'insidePolygon?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ).and(type('6 <= unknown[] <= 20000')),
                      ),
                    ).array(),
                  )
                  .describe(
                    'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
                  ),
                'naturalLanguages?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(SupportedLanguageSchema).array(),
                  )
                  .describe(
                    'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
                  ),
                'ruleContexts?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
                  ),
                'personalizationImpact?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 100')
                  .describe(
                    'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
                  ),
                'userToken?': UserTokenSchema,
                'getRankingInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Whether the search response should include detailed ranking information.',
                  ),
                'synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Whether to take into account an index's synonyms for this search."),
                'clickAnalytics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
                  ),
                'analytics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Whether this search will be included in Analytics.'),
                'analyticsTags?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
                  ),
                'percentileComputation?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Whether to include this search when calculating processing-time percentiles.',
                  ),
                'enableABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Whether to enable A/B testing for this search.'),
                '+': 'reject',
              }),
            ),
          ).and(
            type({
              'attributesToRetrieve?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
                ),
              'ranking?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
                ),
              'relevancyStrictness?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
                ),
              'attributesToHighlight?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
                ),
              'attributesToSnippet?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
                ),
              'highlightPreTag?': HighlightPreTagSchema,
              'highlightPostTag?': HighlightPostTagSchema,
              'snippetEllipsisText?': SnippetEllipsisTextSchema,
              'restrictHighlightAndSnippetArrays?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
                ),
              'hitsPerPage?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 1000')
                .describe('Number of hits per page.'),
              'minWordSizefor1Typo?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                ),
              'minWordSizefor2Typos?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                ),
              'typoTolerance?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
                      ),
                    TypoToleranceEnumSchema,
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
                ),
              'allowTyposOnNumericTokens?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
                ),
              'disableTypoToleranceOnAttributes?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
                ),
              'ignorePlurals?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(SupportedLanguageSchema).array(),
                      )
                      .describe(
                        'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
                      ),
                    BooleanStringSchema,
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
                ),
              'removeStopWords?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(SupportedLanguageSchema).array(),
                      )
                      .describe(
                        'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
                      ),
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
                ),
              'queryLanguages?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(SupportedLanguageSchema).array(),
                )
                .describe(
                  "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
                ),
              'decompoundQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
                ),
              'enableRules?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether to enable rules.'),
              'enablePersonalization?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether to enable Personalization.'),
              'queryType?': QueryTypeSchema,
              'removeWordsIfNoResults?': RemoveWordsIfNoResultsSchema,
              'mode?': ModeSchema,
              'semanticSearch?': type({
                'eventSources?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('unknown').pipe((data, ctx) => {
                      for (const branch of [
                        type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
                          ),
                        type('unknown')
                          .pipe((data) => (data === 'null' ? null : data))
                          .to('null'),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    }),
                  ).or('null'),
                ),
              }).describe(
                'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
              ),
              'advancedSyntax?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
                ),
              'optionalWords?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type('string'),
                    type('unknown')
                      .pipe((data) => (data === 'null' ? null : data))
                      .to('null'),
                    type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]')
                      .describe(
                        'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
                ),
              'disableExactOnAttributes?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
                ),
              'exactOnSingleWordQuery?': ExactOnSingleWordQuerySchema,
              'alternativesAsExact?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(AlternativesAsExactSchema).array(),
                )
                .describe(
                  'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
                ),
              'advancedSyntaxFeatures?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(AdvancedSyntaxFeaturesSchema).array(),
                )
                .describe(
                  'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
                ),
              'distinct?': type('unknown')
                .pipe((data, ctx) => {
                  for (const branch of [
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
                      ),
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0 & number.integer <= 4')
                      .describe(
                        "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
                      ),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                })
                .describe(
                  'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
                ),
              'replaceSynonymsInHighlight?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
                ),
              'minProximity?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 7')
                .describe(
                  'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
                ),
              'responseFields?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
                ),
              'maxValuesPerFacet?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer <= 1000')
                .describe('Maximum number of facet values to return for each facet.'),
              'sortFacetValuesBy?': SortFacetValuesBySchema,
              'attributeCriteriaComputedByMinProximity?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
                ),
              'attributeCriteriaComputedBy?': AttributeCriteriaComputedBySchema,
              'renderingContent?': type({
                'facetOrdering?': type({
                  'facets?': type({
                    'order?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]')
                      .describe(
                        'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                      ),
                    '+': 'reject',
                  }).describe('Order of facet names.'),
                  'values?': type({
                    '[string]': type({
                      'order?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]')
                        .describe(
                          'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                        ),
                      'sortRemainingBy?': SortRemainingBySchema,
                      'hide?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]')
                        .describe('Hide facet values.'),
                      '+': 'reject',
                    }),
                  }).describe('Order of facet values. One object for each facet.'),
                  '+': 'reject',
                }).describe('Order of facet names and facet values in your UI.'),
                'redirect?': RedirectURLSchema,
                'widgets?': type({
                  'banners?': type('unknown')
                    .pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'image?': type({
                            'urls?': type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(BannerImageUrlSchema).array(),
                            ),
                            'title?': 'string',
                            '+': 'reject',
                          }).describe('Image to show inside a banner.'),
                          'link?': BannerLinkSchema,
                          '+': 'reject',
                        }).describe('Banner with image and link to redirect users.'),
                      ).array(),
                    )
                    .describe('Banners defined in the Merchandising Studio for a given search.'),
                  'resultCard?': type({
                    'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe('Whether to show the Result Card for the current search.'),
                    '+': 'reject',
                  }).describe('Agent Studio Result Card to display for a given search.'),
                  '+': 'reject',
                }).describe(
                  'Widgets returned from any rules that are applied to the current search.',
                ),
                '+': 'reject',
              }).describe(
                'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
              ),
              'enableReRanking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
                ),
              'reRankingApplyFilter?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data, ctx) => {
                      for (const branch of [
                        type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(ReRankingApplyFilterSchema).array(),
                        ),
                        type('string'),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    })
                    .describe(
                      'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
                    ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '+': 'reject',
            }),
          ),
        )
          .and(
            type({
              'allowReRankingOnPersonalization?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
                ),
              '+': 'reject',
            }),
          )
          .describe(
            'Each parameter value, including the `query` must not be larger than 512 bytes.',
          ),
        'filters?': type('string').describe(
          'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
        ),
        'validUntil?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
          ),
        'restrictIndices?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
          ),
        'restrictSources?': type('string').describe(
          'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
        ),
        'userToken?': type('string').describe(
          'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
        ),
        '+': 'reject',
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getAccountCopyIndexHandler = defineHandler({
  query: {
    '~standard': type({
      sourceIndexName: 'string',
      destinationAppID: 'string',
      destinationApiKey: 'string',
      destinationIndexName: 'string',
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getReplaceAllObjectsHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'scopes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ScopeTypeSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ReplaceAllObjectsResponseSchema['~standard'] },
})

export const getReplaceAllObjectsWithTransformationHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'scopes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ScopeTypeSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ReplaceAllObjectsWithTransformationResponseSchema['~standard'] },
})

export const getChunkedBatchHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'action?': ActionSchema,
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(BatchResponseSchema).array()['~standard'] },
})

export const getSaveObjectsHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestOptions?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(BatchResponseSchema).array()['~standard'] },
})

export const getSaveObjectsWithTransformationHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestOptions?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(WatchResponseSchema).array()['~standard'] },
})

export const postDeleteObjectsHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      objectIDs: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestOptions?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(BatchResponseSchema).array()['~standard'] },
})

export const postPartialUpdateObjectsHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestOptions?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(BatchResponseSchema).array()['~standard'] },
})

export const postPartialUpdateObjectsWithTransformationHandler = defineHandler({
  query: {
    '~standard': type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestOptions?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(WatchResponseSchema).array()['~standard'] },
})

export const getIndexExistsHandler = defineHandler({
  query: { '~standard': type({ indexName: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getSetClientApiKeyHandler = defineHandler({
  query: { '~standard': type({ apiKey: 'string' })['~standard'] },
})
