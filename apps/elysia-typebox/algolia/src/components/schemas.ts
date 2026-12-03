import { t } from 'elysia'

export const BuiltInOperationTypeSchema = t.UnionEnum(
  ['Increment', 'Decrement', 'Add', 'Remove', 'AddUnique', 'IncrementFrom', 'IncrementSet'],
  { description: 'How to change the attribute.', default: undefined },
)

export const BuiltInOperationValueSchema = t.Union([
  t.String({
    description:
      'A string to append or remove for the `Add`, `Remove`, and `AddUnique` operations.',
  }),
  t.Integer({
    maximum: 9007199254740991,
    description: 'A number to add, remove, or append, depending on the operation.',
  }),
])

export const BuiltInOperationSchema = t.Object(
  { _operation: BuiltInOperationTypeSchema, value: BuiltInOperationValueSchema },
  { additionalProperties: false, description: 'Update to perform on the attribute.' },
)

export const AttributeToUpdateSchema = t.Union([t.String(), BuiltInOperationSchema], {
  deprecated: true,
})

export const ErrorBaseSchema = t.Object(
  { message: t.Optional(t.String({ example: 'Invalid Application-Id or API-Key' })) },
  { description: 'Error.' },
)

export const ParamsAsStringSchema = t.String({
  example: 'hitsPerPage=2&getRankingInfo=1',
  description: 'Search parameters as a URL-encoded query string.',
  default: '',
})

export const SearchParamsStringSchema = t.Object(
  { params: t.Optional(ParamsAsStringSchema) },
  {
    additionalProperties: false,
    title: 'Search parameters as query string',
    description: 'Search parameters as query string.',
  },
)

export const QuerySchema = t.String({ description: 'Search query.', default: '' })

export const SearchParamsQuerySchema = t.Object(
  { query: t.Optional(QuerySchema) },
  { additionalProperties: false },
)

export const SimilarQuerySchema = t.String({
  example: 'comedy drama crime Macy Buscemi',
  description:
    'Keywords to be used instead of the search query to conduct a more broader search.\nUsing the `similarQuery` parameter changes other settings\n- `queryType` is set to `prefixNone`.\n- `removeStopWords` is set to true.\n- `words` is set as the first ranking criterion.\n- All remaining words are treated as `optionalWords`.\nSince the `similarQuery` is supposed to do a broad search, they usually return many results.\nCombine it with `filters` to narrow down the list of results.\n',
  default: '',
})

export const FiltersSchema = t.String({
  example: '(category:Book OR category:Ebook) AND _tags:published',
  description:
    "Filter expression to only include items that match the filter criteria in the response.\n\nYou can use these filter expressions:\n\n- **Numeric filters.** `<facet> <op> <number>`, where `<op>` is one of `<`, `<=`, `=`, `!=`, `>`, `>=`.\n- **Ranges.** `<facet>:<lower> TO <upper>`, where `<lower>` and `<upper>` are the lower and upper limits of the range (inclusive).\n- **Facet filters.** `<facet>:<value>`, where `<facet>` is a facet attribute (case-sensitive) and `<value>` a facet value.\n- **Tag filters.** `_tags:<value>` or just `<value>` (case-sensitive).\n- **Boolean filters.** `<facet>: true | false`.\n\nYou can combine filters with `AND`, `OR`, and `NOT` operators with the following restrictions:\n\n- You can only combine filters of the same type with `OR`.\n  **Not supported:** `facet:value OR num > 3`.\n- You can't use `NOT` with combinations of filters.\n  **Not supported:** `NOT(facet:value OR facet:value)`\n- You can't combine conjunctions (`AND`) with `OR`.\n  **Not supported:** `facet:value OR (facet:value AND facet:value)`\n\nUse quotes if the facet attribute name or facet value contains spaces, keywords (`OR`, `AND`, `NOT`), or quotes.\nIf a facet attribute is an array, the filter matches if it matches at least one element of the array.\n\nFor more information, see [Filters](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering).\n",
})

export const FacetFiltersSchema = t.Recursive((Self) =>
  t.Union([t.Array(Self), t.String()], {
    example: [['category:Book', 'category:-Movie'], 'author:John Doe'],
    description:
      "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
  }),
)

export const OptionalFiltersSchema = t.Recursive((Self) =>
  t.Union([t.Array(Self), t.String()], {
    example: ['category:Book', 'author:John Doe'],
    description:
      "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
  }),
)

export const NumericFiltersSchema = t.Recursive((Self) =>
  t.Union([t.Array(Self), t.String()], {
    example: [['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000'],
    description:
      'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
  }),
)

export const TagFiltersSchema = t.Recursive((Self) =>
  t.Union([t.Array(Self), t.String()], {
    example: [['Book', 'Movie'], 'SciFi'],
    description:
      "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
  }),
)

export const SumOrFiltersScoresSchema = t.Boolean({
  description:
    'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
  default: false,
})

export const RestrictSearchableAttributesSchema = t.Array(t.String(), {
  example: ['title', 'author'],
  description:
    'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
  default: [],
})

export const FacetingAfterDistinctSchema = t.Boolean({
  description:
    "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
  default: false,
})

export const PageSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Page of search results to retrieve.',
  default: 0,
})

export const LengthSchema = t.Integer({
  minimum: 0,
  maximum: 1000,
  description: 'Number of hits to retrieve (used in combination with `offset`).',
})

export const AroundLatLngSchema = t.String({
  example: '40.71,-74.01',
  description:
    'Coordinates for the center of a circle, expressed as a comma-separated string of latitude and longitude.\n\nOnly records included within a circle around this central location are included in the results.\nThe radius of the circle is determined by the `aroundRadius` and `minimumAroundRadius` settings.\nThis parameter is ignored if you also specify `insidePolygon` or `insideBoundingBox`.\n',
  default: '',
})

export const AroundLatLngViaIPSchema = t.Boolean({
  description: "Whether to obtain the coordinates from the request's IP address.",
  default: false,
})

export const AroundRadiusAllSchema = t.Literal('all', {
  title: 'all',
  description: "Return all records with a valid `_geoloc` attribute. Don't filter by distance.",
})

export const AroundRadiusSchema = t.Union(
  [
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Maximum search radius around a central location in meters.',
    }),
    AroundRadiusAllSchema,
  ],
  {
    description:
      'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
  },
)

export const AroundPrecisionFromValueSchema = t.Array(
  t.Object(
    {
      from: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 20,
          description:
            'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
        }),
      ),
      value: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
        }),
      ),
    },
    {
      title: 'range',
      description: 'Range object with lower and upper values in meters to define custom ranges.',
    },
  ),
  { title: 'range objects' },
)

export const AroundPrecisionSchema = t.Union(
  [
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
      default: 10,
    }),
    AroundPrecisionFromValueSchema,
  ],
  {
    description:
      'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
  },
)

export const MinimumAroundRadiusSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  description:
    "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
})

export const InsideBoundingBoxArraySchema = t.Array(
  t.Array(t.Number({ format: 'double' }), { minItems: 4, maxItems: 4 }),
  {
    example: [
      [47.3165, 4.9665, 47.3424, 5.0201],
      [40.9234, 2.1185, 38.643, 1.9916],
    ],
    description:
      'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
  },
)

export const InsideBoundingBoxSchema = t.Union([t.String(), t.Null(), InsideBoundingBoxArraySchema])

export const InsidePolygonSchema = t.Array(
  t.Array(t.Number({ format: 'double' }), { minItems: 6, maxItems: 20000 }),
  {
    example: [
      [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
      [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
    ],
    description:
      'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
  },
)

export const SupportedLanguageSchema = t.UnionEnum(
  [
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
  ],
  { description: 'ISO code for a supported language.', default: undefined },
)

export const NaturalLanguagesSchema = t.Array(SupportedLanguageSchema, {
  description:
    'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
  default: [],
})

export const RuleContextsSchema = t.Array(t.String(), {
  example: ['mobile'],
  description:
    'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
  default: [],
})

export const PersonalizationImpactSchema = t.Integer({
  minimum: 0,
  maximum: 100,
  description:
    'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
  default: 100,
})

export const UserTokenSchema = t.String({
  example: 'test-user-123',
  description:
    'Unique pseudonymous or anonymous user identifier.\n\nThis helps with analytics and click and conversion events.\nFor more information, see [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken).\n',
})

export const GetRankingInfoSchema = t.Boolean({
  description: 'Whether the search response should include detailed ranking information.',
  default: false,
})

export const SynonymsSchema = t.Boolean({
  description: "Whether to take into account an index's synonyms for this search.",
  default: true,
})

export const ClickAnalyticsSchema = t.Boolean({
  description:
    'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
  default: false,
})

export const AnalyticsSchema = t.Boolean({
  description: 'Whether this search will be included in Analytics.',
  default: true,
})

export const AnalyticsTagsSchema = t.Array(t.String(), {
  description:
    'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
  default: [],
})

export const PercentileComputationSchema = t.Boolean({
  description: 'Whether to include this search when calculating processing-time percentiles.',
  default: true,
})

export const EnableABTestSchema = t.Boolean({
  description: 'Whether to enable A/B testing for this search.',
  default: true,
})

export const BaseSearchParamsWithoutQuerySchema = t.Object(
  {
    similarQuery: t.Optional(SimilarQuerySchema),
    filters: t.Optional(FiltersSchema),
    facetFilters: t.Optional(FacetFiltersSchema),
    optionalFilters: t.Optional(OptionalFiltersSchema),
    numericFilters: t.Optional(NumericFiltersSchema),
    tagFilters: t.Optional(TagFiltersSchema),
    sumOrFiltersScores: t.Optional(SumOrFiltersScoresSchema),
    restrictSearchableAttributes: t.Optional(RestrictSearchableAttributesSchema),
    facets: t.Optional(
      t.Array(t.String(), {
        example: ['*'],
        description:
          'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
        default: [],
      }),
    ),
    facetingAfterDistinct: t.Optional(FacetingAfterDistinctSchema),
    page: t.Optional(PageSchema),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Position of the first hit to retrieve.',
      }),
    ),
    length: t.Optional(LengthSchema),
    aroundLatLng: t.Optional(AroundLatLngSchema),
    aroundLatLngViaIP: t.Optional(AroundLatLngViaIPSchema),
    aroundRadius: t.Optional(AroundRadiusSchema),
    aroundPrecision: t.Optional(AroundPrecisionSchema),
    minimumAroundRadius: t.Optional(MinimumAroundRadiusSchema),
    insideBoundingBox: t.Optional(InsideBoundingBoxSchema),
    insidePolygon: t.Optional(InsidePolygonSchema),
    naturalLanguages: t.Optional(NaturalLanguagesSchema),
    ruleContexts: t.Optional(RuleContextsSchema),
    personalizationImpact: t.Optional(PersonalizationImpactSchema),
    userToken: t.Optional(UserTokenSchema),
    getRankingInfo: t.Optional(GetRankingInfoSchema),
    synonyms: t.Optional(SynonymsSchema),
    clickAnalytics: t.Optional(ClickAnalyticsSchema),
    analytics: t.Optional(AnalyticsSchema),
    analyticsTags: t.Optional(AnalyticsTagsSchema),
    percentileComputation: t.Optional(PercentileComputationSchema),
    enableABTest: t.Optional(EnableABTestSchema),
  },
  { additionalProperties: false },
)

export const BaseSearchParamsSchema = t.Intersect([
  SearchParamsQuerySchema,
  BaseSearchParamsWithoutQuerySchema,
])

export const AttributesToRetrieveSchema = t.Array(t.String(), {
  example: ['author', 'title', 'content'],
  description:
    'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
  default: ['*'],
})

export const RelevancyStrictnessSchema = t.Integer({
  maximum: 9007199254740991,
  example: 90,
  description:
    "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
  default: 100,
})

export const AttributesToHighlightSchema = t.Array(t.String(), {
  example: ['author', 'title', 'conten', 'content'],
  description:
    'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
})

export const AttributesToSnippetSchema = t.Array(t.String(), {
  example: ['content:80', 'description'],
  description:
    'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
  default: [],
})

export const HighlightPreTagSchema = t.String({
  description:
    'HTML tag to insert before the highlighted parts in all highlighted results and snippets.',
  default: '<em>',
})

export const HighlightPostTagSchema = t.String({
  description:
    'HTML tag to insert after the highlighted parts in all highlighted results and snippets.',
  default: '</em>',
})

export const SnippetEllipsisTextSchema = t.String({
  description: 'String used as an ellipsis indicator when a snippet is truncated.',
  default: '…',
})

export const RestrictHighlightAndSnippetArraysSchema = t.Boolean({
  description:
    'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
  default: false,
})

export const HitsPerPageSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  description: 'Number of hits per page.',
  default: 20,
})

export const MinWordSizefor1TypoSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
  default: 4,
})

export const MinWordSizefor2TyposSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
  default: 8,
})

export const TypoToleranceEnumSchema = t.UnionEnum(['min', 'strict', 'true', 'false'], {
  title: 'typo tolerance',
  description:
    '- `min`. Return matches with the lowest number of typos.\n  For example, if you have matches without typos, only include those.\n  But if there are no matches without typos (with 1 typo), include matches with 1 typo (2 typos).\n- `strict`. Return matches with the two lowest numbers of typos.\n  With `strict`, the Typo ranking criterion is applied first in the `ranking` setting.\n',
  default: undefined,
})

export const TypoToleranceSchema = t.Union(
  [
    t.Boolean({
      description:
        'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
      default: true,
    }),
    TypoToleranceEnumSchema,
  ],
  {
    description:
      'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
  },
)

export const AllowTyposOnNumericTokensSchema = t.Boolean({
  description:
    'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
  default: true,
})

export const DisableTypoToleranceOnAttributesSchema = t.Array(t.String(), {
  example: ['sku'],
  description:
    'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
  default: [],
})

export const BooleanStringSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const IgnorePluralsSchema = t.Union(
  [
    t.Array(SupportedLanguageSchema, {
      description:
        'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
    }),
    BooleanStringSchema,
    t.Boolean({
      description:
        "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
      default: false,
    }),
  ],
  {
    example: ['ca', 'es'],
    description:
      'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
  },
)

export const RemoveStopWordsSchema = t.Union(
  [
    t.Array(SupportedLanguageSchema, {
      description:
        'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
    }),
    t.Boolean({
      description:
        'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
      default: false,
    }),
  ],
  {
    example: ['ca', 'es'],
    description:
      'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
  },
)

export const QueryLanguagesSchema = t.Array(SupportedLanguageSchema, {
  example: ['es'],
  description:
    "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
  default: [],
})

export const DecompoundQuerySchema = t.Boolean({
  description:
    "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
  default: true,
})

export const EnableRulesSchema = t.Boolean({
  description: 'Whether to enable rules.',
  default: true,
})

export const EnablePersonalizationSchema = t.Boolean({
  description: 'Whether to enable Personalization.',
  default: false,
})

export const QueryTypeSchema = t.UnionEnum(['prefixLast', 'prefixAll', 'prefixNone'], {
  description:
    'Determines if and how query words are interpreted as prefixes.\n\nBy default, only the last query word is treated as a prefix (`prefixLast`).\nTo turn off prefix search, use `prefixNone`.\nAvoid `prefixAll`, which treats all query words as prefixes.\nThis might lead to counterintuitive results and makes your search slower.\n\nFor more information, see [Prefix searching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/prefix-searching).\n',
  default: 'prefixLast',
})

export const RemoveWordsIfNoResultsSchema = t.UnionEnum(
  ['none', 'lastWords', 'firstWords', 'allOptional'],
  {
    example: 'firstWords',
    description:
      "Strategy for removing words from the query when it doesn't return any results.\nThis helps to avoid returning empty search results.\n\n- `none`.\n  No words are removed when a query doesn't return results.\n\n- `lastWords`.\n  Treat the last (then second to last, then third to last) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `firstWords`.\n  Treat the first (then second, then third) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `allOptional`.\n  Treat all words as optional.\n\nFor more information, see [Remove words to improve results](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/in-depth/why-use-remove-words-if-no-results).\n",
    default: 'none',
  },
)

export const ModeSchema = t.UnionEnum(['neuralSearch', 'keywordSearch'], {
  description:
    'Search mode the index will use to query for results.\n\nThis setting only applies to indices, for which Algolia enabled NeuralSearch for you.\n',
  default: 'keywordSearch',
})

export const SemanticSearchSchema = t.Object(
  {
    eventSources: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
  },
)

export const AdvancedSyntaxSchema = t.Boolean({
  description:
    'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
  default: false,
})

export const OptionalWordsArraySchema = t.Array(t.String(), {
  example: ['blue', 'iphone case'],
  description:
    'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
  default: [],
})

export const OptionalWordsSchema = t.Union([t.String(), t.Null(), OptionalWordsArraySchema], {
  description:
    'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
})

export const DisableExactOnAttributesSchema = t.Array(t.String(), {
  example: ['description'],
  description:
    'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
  default: [],
})

export const ExactOnSingleWordQuerySchema = t.UnionEnum(['attribute', 'none', 'word'], {
  description:
    'Determines how the [Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes) is computed when the search query has only one word.\n\n- `attribute`.\n  The Exact ranking criterion is 1 if the query word and attribute value are the same.\n  For example, a search for "road" will match the value "road", but not "road trip".\n\n- `none`.\n  The Exact ranking criterion is ignored on single-word searches.\n\n- `word`.\n  The Exact ranking criterion is 1 if the query word is found in the attribute value.\n  The query word must have at least 3 characters and must not be a stop word.\n  Only exact matches will be highlighted,\n  partial and prefix matches won\'t.\n',
  default: 'attribute',
})

export const AlternativesAsExactSchema = t.UnionEnum(
  ['ignorePlurals', 'singleWordSynonym', 'multiWordsSynonym', 'ignoreConjugations'],
  { default: undefined },
)

export const IndexSettingsAlternativesAsExactSchema = t.Array(AlternativesAsExactSchema, {
  description:
    'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
  default: ['ignorePlurals', 'singleWordSynonym'],
})

export const AdvancedSyntaxFeaturesSchema = t.UnionEnum(['exactPhrase', 'excludeWords'], {
  default: undefined,
})

export const IndexSettingsAdvancedSyntaxFeaturesSchema = t.Array(AdvancedSyntaxFeaturesSchema, {
  description:
    'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
  default: ['exactPhrase', 'excludeWords'],
})

export const DistinctSchema = t.Union(
  [
    t.Boolean({
      description:
        'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
    }),
    t.Integer({
      minimum: 0,
      maximum: 4,
      description:
        "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
      default: 0,
    }),
  ],
  {
    example: 1,
    description:
      'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
  },
)

export const ReplaceSynonymsInHighlightSchema = t.Boolean({
  description:
    'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
  default: false,
})

export const MinProximitySchema = t.Integer({
  minimum: 1,
  maximum: 7,
  description:
    'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
  default: 1,
})

export const ResponseFieldsSchema = t.Array(t.String(), {
  description:
    "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
  default: ['*'],
})

export const MaxValuesPerFacetSchema = t.Integer({
  maximum: 1000,
  description: 'Maximum number of facet values to return for each facet.',
  default: 100,
})

export const SortFacetValuesBySchema = t.String({
  description:
    "Order in which to retrieve facet values.\n- `count`.\n  Facet values are retrieved by decreasing count.\n  The count is the number of matching records containing this facet value.\n- `alpha`.\n  Retrieve facet values alphabetically.\nThis setting doesn't influence how facet values are displayed in your UI (see `renderingContent`).\nFor more information, see [facet value display](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/facet-display/js).\n",
  default: 'count',
})

export const AttributeCriteriaComputedByMinProximitySchema = t.Boolean({
  description:
    'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
  default: false,
})

export const AttributeCriteriaComputedBySchema = t.UnionEnum(['minProximity', 'best', 'sum'], {
  title: 'attribute criteria computed by',
  description:
    "Strategy for computing the Attribute ranking criterion.\nThis mainly affects multi-word queries with matches in more than one attribute.\n\nThe `ranking` setting decides whether `best` takes effect.\nWhen Attribute comes after Proximity, which is the default order, the engine always uses the `minProximity` strategy and ignores `best`.\nTo select `best`, move Attribute before Proximity in `ranking`.\nThe `sum` strategy applies in both orders.\n\n- `minProximity`.\n  Pick the best matching attribute from the attributes that form the best proximity score.\n  On an ordered attribute, the match position breaks ties.\n- `best`.\n  Pick the best matching attribute from all attributes that match any query word.\n  On an ordered attribute, the match position breaks ties.\n- `sum`.\n  Add up a score for every query word instead of picking one attribute.\n  Each word's score comes from the attribute it matched, and from its position in that attribute when the attribute is ordered.\n  A query word that matches nothing adds a large penalty.\n  A record with a lower total ranks higher.\n  A record therefore cannot rank high only because one word of a multi-word query matched a top attribute.\n  Use `sum` with short, relevant attributes, and set long-text attributes to unordered.\n",
  default: 'best',
})

export const OrderSchema = t.Array(t.String(), {
  description:
    'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
})

export const FacetsSchema = t.Object(
  { order: t.Optional(OrderSchema) },
  { additionalProperties: false, description: 'Order of facet names.' },
)

export const SortRemainingBySchema = t.UnionEnum(['count', 'alpha', 'hidden'], {
  description:
    "Order of facet values that aren't explicitly positioned with the `order` setting.\n\n- `count`.\n  Order remaining facet values by decreasing count.\n  The count is the number of matching records containing this facet value.\n\n- `alpha`.\n  Sort facet values alphabetically.\n\n- `hidden`.\n  Don't show facet values that aren't explicitly positioned.\n",
  default: undefined,
})

export const HideSchema = t.Array(t.String(), { description: 'Hide facet values.' })

export const ValueSchema = t.Object(
  {
    order: t.Optional(OrderSchema),
    sortRemainingBy: t.Optional(SortRemainingBySchema),
    hide: t.Optional(HideSchema),
  },
  { additionalProperties: false },
)

export const ValuesSchema = t.Record(t.String(), ValueSchema, {
  description: 'Order of facet values. One object for each facet.',
})

export const FacetOrderingSchema = t.Object(
  { facets: t.Optional(FacetsSchema), values: t.Optional(ValuesSchema) },
  { additionalProperties: false, description: 'Order of facet names and facet values in your UI.' },
)

export const RedirectURLSchema = t.Object(
  { url: t.Optional(t.String()) },
  { additionalProperties: false, description: 'The redirect rule container.' },
)

export const BannerImageUrlSchema = t.Object(
  { url: t.Optional(t.String()) },
  { additionalProperties: false, description: 'URL for an image to show inside a banner.' },
)

export const BannerImageSchema = t.Object(
  { urls: t.Optional(t.Array(BannerImageUrlSchema)), title: t.Optional(t.String()) },
  { additionalProperties: false, description: 'Image to show inside a banner.' },
)

export const BannerLinkSchema = t.Object(
  { url: t.Optional(t.String()) },
  {
    additionalProperties: false,
    description: 'Link for a banner defined in the Merchandising Studio.',
  },
)

export const BannerSchema = t.Object(
  { image: t.Optional(BannerImageSchema), link: t.Optional(BannerLinkSchema) },
  { additionalProperties: false, description: 'Banner with image and link to redirect users.' },
)

export const BannersSchema = t.Array(BannerSchema, {
  description: 'Banners defined in the Merchandising Studio for a given search.',
})

export const ResultCardSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether to show the Result Card for the current search.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Agent Studio Result Card to display for a given search.',
  },
)

export const WidgetsSchema = t.Object(
  { banners: t.Optional(BannersSchema), resultCard: t.Optional(ResultCardSchema) },
  {
    additionalProperties: false,
    description: 'Widgets returned from any rules that are applied to the current search.',
  },
)

export const RenderingContentSchema = t.Object(
  {
    facetOrdering: t.Optional(FacetOrderingSchema),
    redirect: t.Optional(RedirectURLSchema),
    widgets: t.Optional(WidgetsSchema),
  },
  {
    additionalProperties: false,
    description:
      'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
  },
)

export const EnableReRankingSchema = t.Boolean({
  description:
    'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
  default: true,
})

export const ReRankingApplyFilterSchema = t.Recursive((Self) =>
  t.Union([t.Array(Self), t.String()], {
    description:
      'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
  }),
)

export const IndexSettingsAsSearchParamsSchema = t.Object(
  {
    attributesToRetrieve: t.Optional(AttributesToRetrieveSchema),
    ranking: t.Optional(
      t.Array(t.String(), {
        description:
          'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
        default: ['typo', 'geo', 'words', 'filters', 'proximity', 'attribute', 'exact', 'custom'],
      }),
    ),
    relevancyStrictness: t.Optional(RelevancyStrictnessSchema),
    attributesToHighlight: t.Optional(AttributesToHighlightSchema),
    attributesToSnippet: t.Optional(AttributesToSnippetSchema),
    highlightPreTag: t.Optional(HighlightPreTagSchema),
    highlightPostTag: t.Optional(HighlightPostTagSchema),
    snippetEllipsisText: t.Optional(SnippetEllipsisTextSchema),
    restrictHighlightAndSnippetArrays: t.Optional(RestrictHighlightAndSnippetArraysSchema),
    hitsPerPage: t.Optional(HitsPerPageSchema),
    minWordSizefor1Typo: t.Optional(MinWordSizefor1TypoSchema),
    minWordSizefor2Typos: t.Optional(MinWordSizefor2TyposSchema),
    typoTolerance: t.Optional(TypoToleranceSchema),
    allowTyposOnNumericTokens: t.Optional(AllowTyposOnNumericTokensSchema),
    disableTypoToleranceOnAttributes: t.Optional(DisableTypoToleranceOnAttributesSchema),
    ignorePlurals: t.Optional(IgnorePluralsSchema),
    removeStopWords: t.Optional(RemoveStopWordsSchema),
    queryLanguages: t.Optional(QueryLanguagesSchema),
    decompoundQuery: t.Optional(DecompoundQuerySchema),
    enableRules: t.Optional(EnableRulesSchema),
    enablePersonalization: t.Optional(EnablePersonalizationSchema),
    queryType: t.Optional(QueryTypeSchema),
    removeWordsIfNoResults: t.Optional(RemoveWordsIfNoResultsSchema),
    mode: t.Optional(ModeSchema),
    semanticSearch: t.Optional(SemanticSearchSchema),
    advancedSyntax: t.Optional(AdvancedSyntaxSchema),
    optionalWords: t.Optional(OptionalWordsSchema),
    disableExactOnAttributes: t.Optional(DisableExactOnAttributesSchema),
    exactOnSingleWordQuery: t.Optional(ExactOnSingleWordQuerySchema),
    alternativesAsExact: t.Optional(IndexSettingsAlternativesAsExactSchema),
    advancedSyntaxFeatures: t.Optional(IndexSettingsAdvancedSyntaxFeaturesSchema),
    distinct: t.Optional(DistinctSchema),
    replaceSynonymsInHighlight: t.Optional(ReplaceSynonymsInHighlightSchema),
    minProximity: t.Optional(MinProximitySchema),
    responseFields: t.Optional(ResponseFieldsSchema),
    maxValuesPerFacet: t.Optional(MaxValuesPerFacetSchema),
    sortFacetValuesBy: t.Optional(SortFacetValuesBySchema),
    attributeCriteriaComputedByMinProximity: t.Optional(
      AttributeCriteriaComputedByMinProximitySchema,
    ),
    attributeCriteriaComputedBy: t.Optional(AttributeCriteriaComputedBySchema),
    renderingContent: t.Optional(RenderingContentSchema),
    enableReRanking: t.Optional(EnableReRankingSchema),
    reRankingApplyFilter: t.Optional(t.Union([ReRankingApplyFilterSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const AllowReRankingOnPersonalizationSchema = t.Boolean({
  description:
    "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
  default: false,
})

export const SearchParamsAllowReRankingSchema = t.Object(
  { allowReRankingOnPersonalization: t.Optional(AllowReRankingOnPersonalizationSchema) },
  { additionalProperties: false },
)

export const SearchParamsObjectSchema = t.Intersect(
  [BaseSearchParamsSchema, IndexSettingsAsSearchParamsSchema, SearchParamsAllowReRankingSchema],
  {
    title: 'Search parameters as object',
    description: 'Each parameter value, including the `query` must not be larger than 512 bytes.',
  },
)

export const SearchParamsSchema = t.Union([SearchParamsStringSchema, SearchParamsObjectSchema])

export const ProcessingTimeMSSchema = t.Integer({
  maximum: 9007199254740991,
  example: 20,
  description: 'Time the server took to process the request, in milliseconds.',
})

export const RedirectRuleIndexMetadataSchema = t.Object({
  source: t.String({ description: 'Source index for the redirect rule.' }),
  dest: t.String({ description: 'Destination index for the redirect rule.' }),
  reason: t.String({ description: 'Reason for the redirect rule.' }),
  succeed: t.Boolean({ description: 'Redirect rule status.' }),
  data: t.Object(
    { ruleObjectID: t.String() },
    { title: 'redirectRuleIndexData', description: 'Redirect rule data.' },
  ),
})

export const UserDataSchema = t.Unknown()

export const BaseSearchResponseSchema = t.Object({
  abTestID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'A/B test ID. This is only included in the response for indices that are part of an A/B test.',
    }),
  ),
  abTestVariantID: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'Variant ID. This is only included in the response for indices that are part of an A/B test.',
    }),
  ),
  aroundLatLng: t.Optional(
    t.String({
      pattern: '^(-?\\d+(\\.\\d+)?),\\s*(-?\\d+(\\.\\d+)?)$',
      example: '40.71,-74.01',
      description: 'Computed geographical location.',
    }),
  ),
  automaticRadius: t.Optional(
    t.String({ description: 'Distance from a central coordinate provided by `aroundLatLng`.' }),
  ),
  exhaustive: t.Optional(
    t.Object(
      {
        facetsCount: t.Optional(
          t.Boolean({
            title: 'facetsCount',
            description:
              'Whether the facet count is exhaustive (`true`) or approximate (`false`). See the [related discussion](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
          }),
        ),
        facetValues: t.Optional(
          t.Boolean({
            title: 'facetValues',
            description: 'The value is `false` if not all facet values are retrieved.',
          }),
        ),
        nbHits: t.Optional(
          t.Boolean({
            title: 'nbHits',
            description:
              'Whether the `nbHits` is exhaustive (`true`) or approximate (`false`). When the query takes more than 50ms to be processed, the engine makes an approximation. This can happen when using complex filters on millions of records, when typo-tolerance was not exhaustive, or when enough hits have been retrieved (for example, after the engine finds 10,000 exact matches). `nbHits` is reported as non-exhaustive whenever an approximation is made, even if the approximation didn’t, in the end, impact the exhaustivity of the query.',
          }),
        ),
        rulesMatch: t.Optional(
          t.Boolean({
            title: 'rulesMatch',
            description:
              'Rules matching exhaustivity. The value is `false` if rules were enable for this query, and could not be fully processed due a timeout. This is generally caused by the number of alternatives (such as typos) which is too large.',
          }),
        ),
        typo: t.Optional(
          t.Boolean({
            title: 'typo',
            description:
              'Whether the typo search was exhaustive (`true`) or approximate (`false`). An approximation is done when the typo search query part takes more than 10% of the query budget (ie. 5ms by default) to be processed (this can happen when a lot of typo alternatives exist for the query). This field will not be included when typo-tolerance is entirely disabled.',
          }),
        ),
      },
      {
        title: 'exhaustive',
        description:
          'Whether certain properties of the search response are calculated exhaustive (exact) or approximated.',
      },
    ),
  ),
  appliedRules: t.Optional(
    t.Array(t.Object({}), { title: 'appliedRules', description: 'Rules applied to the query.' }),
  ),
  exhaustiveFacetsCount: t.Optional(
    t.Boolean({
      description: 'See the `facetsCount` field of the `exhaustive` object in the response.',
      deprecated: true,
    }),
  ),
  exhaustiveNbHits: t.Optional(
    t.Boolean({
      description: 'See the `nbHits` field of the `exhaustive` object in the response.',
      deprecated: true,
    }),
  ),
  exhaustiveTypo: t.Optional(
    t.Boolean({
      description: 'See the `typo` field of the `exhaustive` object in the response.',
      deprecated: true,
    }),
  ),
  facets: t.Optional(
    t.Record(t.String(), t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })), {
      example: { category: { food: 1, tech: 42 } },
      title: 'facets',
      description: 'Facet counts.',
    }),
  ),
  facets_stats: t.Optional(
    t.Record(
      t.String(),
      t.Object(
        {
          min: t.Optional(
            t.Number({ format: 'double', description: 'Minimum value in the results.' }),
          ),
          max: t.Optional(
            t.Number({ format: 'double', description: 'Maximum value in the results.' }),
          ),
          avg: t.Optional(
            t.Number({ format: 'double', description: 'Average facet value in the results.' }),
          ),
          sum: t.Optional(
            t.Number({ format: 'double', description: 'Sum of all values in the results.' }),
          ),
        },
        { title: 'facetStats' },
      ),
      { description: 'Statistics for numerical facets.' },
    ),
  ),
  index: t.Optional(
    t.String({ example: 'indexName', description: 'Index name used for the query.' }),
  ),
  indexUsed: t.Optional(
    t.String({
      example: 'indexNameAlt',
      description:
        "Index name used for the query. During A/B testing, the targeted index isn't always the index used by the query.",
    }),
  ),
  message: t.Optional(t.String({ description: 'Warnings about the query.' })),
  nbSortedHits: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'Number of hits selected and sorted by the relevant sort algorithm.',
    }),
  ),
  parsedQuery: t.Optional(
    t.String({
      example: 'george clo',
      description:
        'Post-[normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/#what-does-normalization-mean) query string that will be searched.',
    }),
  ),
  processingTimeMS: t.Optional(ProcessingTimeMSSchema),
  processingTimingsMS: t.Optional(
    t.Object(
      {},
      {
        description:
          'Experimental. List of processing steps and their times, in milliseconds. You can use this list to investigate performance issues.',
      },
    ),
  ),
  queryAfterRemoval: t.Optional(
    t.String({
      description:
        'Markup text indicating which parts of the original query have been removed to retrieve a non-empty result set.',
    }),
  ),
  redirect: t.Optional(
    t.Object(
      { index: t.Optional(t.Array(RedirectRuleIndexMetadataSchema)) },
      {
        title: 'redirect',
        description:
          '[Redirect results to a URL](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/redirects), this this parameter is for internal use only.\n',
      },
    ),
  ),
  renderingContent: t.Optional(RenderingContentSchema),
  serverTimeMS: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'Time the server took to process the request, in milliseconds.',
    }),
  ),
  serverUsed: t.Optional(
    t.String({
      example: 'c2-uk-3.algolia.net',
      description: 'Host name of the server that processed the request.',
    }),
  ),
  userData: t.Optional(UserDataSchema),
  queryID: t.Optional(
    t.String({
      example: 'a00dbc80a8d13c4565a442e7e2dca80a',
      description:
        'Unique identifier for the query. This is used for [click analytics](https://www.algolia.com/doc/guides/analytics/click-analytics).',
    }),
  ),
  _automaticInsights: t.Optional(
    t.Boolean({
      description: 'Whether automatic events collection is enabled for the application.',
    }),
  ),
})

export const NbHitsSchema = t.Integer({
  maximum: 9007199254740991,
  example: 20,
  description: 'Number of results (hits).',
})

export const NbPagesSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1,
  description: 'Number of pages of results.',
})

export const SearchPaginationSchema = t.Object(
  {
    page: t.Optional(PageSchema),
    nbHits: t.Optional(NbHitsSchema),
    nbPages: t.Optional(NbPagesSchema),
    hitsPerPage: t.Optional(HitsPerPageSchema),
  },
  { additionalProperties: false },
)

export const ObjectIDSchema = t.String({
  example: 'test-record-123',
  description: 'Unique record identifier.',
})

export const HighlightedValueSchema = t.String({
  example: '<em>George</em> <em>Clo</em>oney',
  description: 'Highlighted attribute value, including HTML tags.',
})

export const MatchLevelSchema = t.UnionEnum(['none', 'partial', 'full'], {
  description: 'Whether the whole query string matches or only a part.',
  default: undefined,
})

export const HighlightResultOptionSchema = t.Object(
  {
    value: HighlightedValueSchema,
    matchLevel: MatchLevelSchema,
    matchedWords: t.Array(t.String(), {
      example: ['action'],
      description: 'List of matched words from the search query.',
    }),
    fullyHighlighted: t.Optional(
      t.Boolean({ description: 'Whether the entire attribute value is highlighted.' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'highlightResultOption',
    description: 'Surround words that match the query with HTML tags for highlighting.',
  },
)

export const HighlightResultSchema = t.Recursive((Self) =>
  t.Union([
    HighlightResultOptionSchema,
    t.Record(t.String(), Self, {
      title: 'highlightResultMap',
      description: 'Surround words that match the query with HTML tags for highlighting.',
    }),
    t.Array(Self, {
      title: 'highlightResultArray',
      description: 'Surround words that match the query with HTML tags for highlighting.',
    }),
  ]),
)

export const HighlightResultArraySchema = t.Array(HighlightResultSchema, {
  title: 'highlightResultArray',
  description: 'Surround words that match the query with HTML tags for highlighting.',
})

export const HighlightResultMapSchema = t.Record(t.String(), HighlightResultSchema, {
  title: 'highlightResultMap',
  description: 'Surround words that match the query with HTML tags for highlighting.',
})

export const SnippetResultOptionSchema = t.Object(
  { value: HighlightedValueSchema, matchLevel: MatchLevelSchema },
  {
    additionalProperties: false,
    title: 'snippetResultOption',
    description: 'Snippets that show the context around a matching search query.',
  },
)

export const SnippetResultSchema = t.Recursive((Self) =>
  t.Union([
    SnippetResultOptionSchema,
    t.Record(t.String(), Self, {
      title: 'snippetResultMap',
      description: 'Snippets that show the context around a matching search query.',
    }),
    t.Array(Self, {
      title: 'snippetResultArray',
      description: 'Snippets that show the context around a matching search query.',
    }),
  ]),
)

export const SnippetResultArraySchema = t.Array(SnippetResultSchema, {
  title: 'snippetResultArray',
  description: 'Snippets that show the context around a matching search query.',
})

export const SnippetResultMapSchema = t.Record(t.String(), SnippetResultSchema, {
  title: 'snippetResultMap',
  description: 'Snippets that show the context around a matching search query.',
})

export const MatchedGeoLocationSchema = t.Object({
  lat: t.Optional(t.Number({ format: 'double', description: 'Latitude of the matched location.' })),
  lng: t.Optional(
    t.Number({ format: 'double', description: 'Longitude of the matched location.' }),
  ),
  distance: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Distance between the matched location and the search location (in meters).',
    }),
  ),
})

export const PersonalizationSchema = t.Object({
  filtersScore: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The score of the filters.' }),
  ),
  rankingScore: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The score of the ranking.' }),
  ),
  score: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The score of the event.' }),
  ),
})

export const RankingInfoSchema = t.Object(
  {
    filters: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Whether a filter matched the query.',
      }),
    ),
    firstMatchedWord: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Position of the first matched word in the best matching attribute of the record.',
    }),
    geoDistance: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Distance between the geo location in the search query and the best matching geo location in the record, divided by the geo precision (in meters).',
    }),
    geoPrecision: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Precision used when computing the geo distance, in meters.',
      }),
    ),
    matchedGeoLocation: t.Optional(MatchedGeoLocationSchema),
    personalization: t.Optional(PersonalizationSchema),
    nbExactWords: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of exactly matched words.',
    }),
    nbTypos: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of typos encountered when matching the record.',
    }),
    promoted: t.Optional(t.Boolean({ description: 'Whether the record was promoted by a rule.' })),
    proximityDistance: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Number of words between multiple matches in the query plus 1. For single word queries, `proximityDistance` is 0.',
      }),
    ),
    userScore: t.Integer({
      maximum: 9007199254740991,
      description:
        'Overall ranking of the record, expressed as a single integer. This attribute is internal.',
    }),
    words: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Number of matched words.' }),
    ),
    promotedByReRanking: t.Optional(t.Boolean({ description: 'Whether the record is re-ranked.' })),
  },
  {
    additionalProperties: false,
    description: "Object with detailed information about the record's ranking.",
  },
)

export const DistinctSeqIDSchema = t.Integer({ maximum: 9007199254740991 })

export const HitSchema = t.Object(
  {
    objectID: ObjectIDSchema,
    _highlightResult: t.Optional(HighlightResultMapSchema),
    _snippetResult: t.Optional(SnippetResultMapSchema),
    _rankingInfo: t.Optional(RankingInfoSchema),
    _distinctSeqID: t.Optional(DistinctSeqIDSchema),
  },
  {
    description:
      'Search result.\n\nA hit is a record from your index, augmented with special attributes for highlighting, snippeting, and ranking.\n',
  },
)

export const QueryCategorizationTypeSchema = t.UnionEnum(['narrow', 'broad', 'ambiguous', 'none'], {
  description: 'Classification of the query scope.',
  default: undefined,
})

export const CategoryPredictionBinSchema = t.UnionEnum(
  ['certain', 'very high', 'high', 'low', 'very low'],
  { description: 'Confidence level of the category prediction.', default: undefined },
)

export const HierarchyPathEntrySchema = t.Object({
  facetName: t.Optional(
    t.String({
      description: 'Facet attribute name at this hierarchy level, for example, `categories.lvl0`.',
    }),
  ),
  facetValue: t.Optional(
    t.String({ description: 'Facet value at this level of the category hierarchy.' }),
  ),
  depth: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Depth level in the category hierarchy, starting at 0.',
    }),
  ),
})

export const CategoryPredictionSchema = t.Object({
  bin: t.Optional(CategoryPredictionBinSchema),
  hierarchyPath: t.Optional(
    t.Array(HierarchyPathEntrySchema, {
      description: 'Ordered list of category levels from root to the predicted category.',
    }),
  ),
})

export const AutoFilteringFilterEntrySchema = t.Union([t.String(), t.Array(t.String())])

export const AutoFilteringResultSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether automatic filtering was applied to this query.' }),
    ),
    maxDepth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum category hierarchy depth used for filtering.',
      }),
    ),
    facetFilters: t.Optional(
      t.Array(AutoFilteringFilterEntrySchema, {
        description: 'Facet filters automatically applied to the query.',
      }),
    ),
    optionalFilters: t.Optional(
      t.Array(AutoFilteringFilterEntrySchema, {
        description: 'Optional filters automatically applied to boost relevant categories.',
      }),
    ),
  },
  { description: 'Result of automatic filtering applied by Query Categorization.' },
)

export const QueryCategorizationSchema = t.Object(
  {
    normalizedQuery: t.Optional(
      t.String({ description: 'Processed and normalized version of the original search query.' }),
    ),
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of times this normalized query was observed during the training window.',
      }),
    ),
    type: t.Optional(QueryCategorizationTypeSchema),
    categories: t.Optional(
      t.Array(CategoryPredictionSchema, {
        description: 'List of category predictions with confidence levels.',
      }),
    ),
    autofiltering: t.Optional(AutoFilteringResultSchema),
  },
  {
    description:
      'Query Categorization prediction returned by the AI model.\nThis field is empty when the model cannot categorize the query.\nSee [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/).\n',
  },
)

export const ResponseExtensionsSchema = t.Object(
  { queryCategorization: t.Optional(QueryCategorizationSchema) },
  {
    description:
      'AI-generated metadata returned alongside search results.\nPresent when Algolia AI features such as [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) are enabled.\n',
  },
)

export const SearchHitsSchema = t.Object({
  hits: t.Array(HitSchema, {
    description:
      'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
  }),
  query: t.Optional(QuerySchema),
  params: t.Optional(
    t.String({
      example: 'query=a&hitsPerPage=20',
      description: 'URL-encoded string of all search parameters.',
    }),
  ),
  extensions: t.Optional(ResponseExtensionsSchema),
})

export const SearchResponseSchema = t.Intersect([
  BaseSearchResponseSchema,
  SearchPaginationSchema,
  SearchHitsSchema,
])

export const IndexNameSchema = t.String({
  example: 'products',
  description: 'Index name (case-sensitive).',
})

export const SearchTypeDefaultSchema = t.Literal('default', {
  description:
    '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
  default: 'default',
})

export const SearchExtensionsQueryCategorizationSchema = t.Object(
  {
    enableCategoriesRetrieval: t.Optional(
      t.Boolean({
        description:
          'Whether to retrieve category predictions in the response `extensions.queryCategorization` field.',
        default: false,
      }),
    ),
    enableAutoFiltering: t.Optional(
      t.Boolean({
        description:
          'Whether to automatically apply category-based filters and boosts to search results.',
        default: false,
      }),
    ),
  },
  {
    description:
      'Parameters for the [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) AI feature.',
  },
)

export const SearchExtensionsSchema = t.Object(
  { queryCategorization: t.Optional(SearchExtensionsQueryCategorizationSchema) },
  {
    description:
      'Additional parameters for Algolia AI features.\nUsed to enable [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) and other AI-powered capabilities.\n',
  },
)

export const SearchForHitsOptionsSchema = t.Object({
  indexName: IndexNameSchema,
  type: t.Optional(SearchTypeDefaultSchema),
  extensions: t.Optional(SearchExtensionsSchema),
})

export const SearchForHitsSchema = t.Intersect([SearchParamsSchema, SearchForHitsOptionsSchema])

export const FacetQuerySchema = t.String({
  example: 'george',
  description: "Text to search inside the facet's values.",
  default: '',
})

export const MaxFacetHitsSchema = t.Integer({
  maximum: 100,
  description:
    'Maximum number of facet values to return when [searching for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).',
  default: 10,
})

export const SearchTypeFacetSchema = t.Literal('facet', {
  description:
    '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
  default: 'facet',
})

export const SearchForFacetsOptionsSchema = t.Object({
  facet: t.String({ description: 'Facet name.' }),
  indexName: IndexNameSchema,
  facetQuery: t.Optional(FacetQuerySchema),
  maxFacetHits: t.Optional(MaxFacetHitsSchema),
  type: SearchTypeFacetSchema,
})

export const SearchForFacetsSchema = t.Intersect([SearchParamsSchema, SearchForFacetsOptionsSchema])

export const SearchQuerySchema = t.Union([SearchForHitsSchema, SearchForFacetsSchema])

export const SearchStrategySchema = t.UnionEnum(['none', 'stopIfEnoughMatches'], {
  description:
    'Strategy for multiple search queries:\n\n- `none`. Run all queries.\n- `stopIfEnoughMatches`. Run the queries one by one, stopping as soon as a query matches at least the `hitsPerPage` number of results.\n',
  default: undefined,
})

export const SearchForFacetValuesResponseSchema = t.Object(
  {
    facetHits: t.Array(
      t.Object(
        {
          value: t.String({ example: 'Mobile phone', description: 'Facet value.' }),
          highlighted: HighlightedValueSchema,
          count: t.Integer({
            maximum: 9007199254740991,
            description:
              'Number of records with this facet value. [The count may be approximated](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
          }),
        },
        { additionalProperties: false, title: 'facetHits' },
      ),
      { description: 'Matching facet values.' },
    ),
    exhaustiveFacetsCount: t.Boolean({
      description:
        'Whether the facet count is exhaustive (true) or approximate (false).\nFor more information, see [Why are my facet and hit counts not accurate](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).\n',
    }),
    processingTimeMS: t.Optional(ProcessingTimeMSSchema),
  },
  { additionalProperties: false },
)

export const SearchResponsePartialSchema = t.Intersect(
  [
    BaseSearchResponseSchema,
    SearchPaginationSchema,
    t.Object({
      hits: t.Optional(
        t.Array(HitSchema, {
          description:
            'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
        }),
      ),
      query: t.Optional(QuerySchema),
      params: t.Optional(
        t.String({
          example: 'query=a&hitsPerPage=20',
          description: 'URL-encoded string of all search parameters.',
        }),
      ),
      extensions: t.Optional(ResponseExtensionsSchema),
    }),
  ],
  {
    description:
      'Partial search response returned when the `responseFields` parameter excludes\nfields like `hits`. Contains all possible search response properties but\nnone are required, so it acts as an unconditional fallback during oneOf\ndeserialization.\n',
  },
)

export const SearchResultSchema = t.Union([
  SearchResponseSchema,
  SearchForFacetValuesResponseSchema,
  SearchResponsePartialSchema,
])

export const CursorSchema = t.Object(
  {
    cursor: t.Optional(
      t.String({
        example: 'jMDY3M2MwM2QwMWUxMmQwYWI0ZTN',
        description:
          'Cursor to get the next page of the response.\n\nThe parameter must match the value returned in the response of a previous request.\nThe last page of the response does not return a `cursor` attribute.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BrowseParamsObjectSchema = t.Intersect([SearchParamsObjectSchema, CursorSchema])

export const BrowseParamsSchema = t.Union([BrowseParamsObjectSchema, SearchParamsStringSchema])

export const BrowsePaginationSchema = t.Object(
  {
    page: t.Optional(PageSchema),
    nbHits: t.Optional(NbHitsSchema),
    nbPages: t.Optional(NbPagesSchema),
    hitsPerPage: t.Optional(HitsPerPageSchema),
  },
  { additionalProperties: false },
)

export const BrowseResponseSchema = t.Intersect([
  BaseSearchResponseSchema,
  BrowsePaginationSchema,
  SearchHitsSchema,
  CursorSchema,
])

export const CreatedAtSchema = t.String({
  example: '2023-07-04T12:49:15Z',
  description: 'Date and time when the object was created, in RFC 3339 format.',
})

export const TaskIDSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: 1514562690001,
  description:
    "Unique identifier of a task.\n\nA successful API response means that a task was added to a queue.\nIt might not run immediately.\nYou can check the task's progress with the [`task` operation](https://www.algolia.com/doc/rest-api/search/get-task) and this task ID.\n",
})

export const DeletedAtSchema = t.String({
  example: '2023-06-27T14:42:38.831Z',
  description: 'Date and time when the object was deleted, in RFC 3339 format.',
})

export const UpdatedAtSchema = t.String({
  example: '2023-07-04T12:49:15Z',
  description: 'Date and time when the object was updated, in RFC 3339 format.',
})

export const DeleteByParamsSchema = t.Object(
  {
    facetFilters: t.Optional(FacetFiltersSchema),
    filters: t.Optional(FiltersSchema),
    numericFilters: t.Optional(NumericFiltersSchema),
    tagFilters: t.Optional(TagFiltersSchema),
    aroundLatLng: t.Optional(AroundLatLngSchema),
    aroundRadius: t.Optional(AroundRadiusSchema),
    insideBoundingBox: t.Optional(InsideBoundingBoxSchema),
    insidePolygon: t.Optional(InsidePolygonSchema),
  },
  { additionalProperties: false },
)

export const UpdatedAtResponseSchema = t.Object(
  { taskID: TaskIDSchema, updatedAt: UpdatedAtSchema },
  { additionalProperties: false, description: 'Response, taskID, and update timestamp.' },
)

export const ActionSchema = t.UnionEnum(
  [
    'addObject',
    'updateObject',
    'partialUpdateObject',
    'partialUpdateObjectNoCreate',
    'deleteObject',
    'delete',
    'clear',
  ],
  {
    description:
      'Which indexing operation to perform:\n\n- `addObject`: adds records to an index.\n   Equivalent to the "Add a new record (with auto-generated object ID)" operation.\n- `updateObject`: adds or replaces records in an index.\n   Equivalent to the "Add or replace a record" operation.\n- `partialUpdateObject`: adds or updates attributes within records.\n   Equivalent to the "Add or update attributes" operation with the `createIfNoExists` parameter set to true.\n   (If a record with the specified `objectID` doesn\'t exist in the specified index, this action adds the record to the index).\n- `partialUpdateObjectNoCreate`: same as `partialUpdateObject`, but with `createIfNoExists` set to false.\n   (A record isn\'t added to the index if its `objectID` doesn\'t exist).\n- `deleteObject`: delete records from an index.\n  Equivalent to the "Delete a record" operation.\n- `delete`. Delete an index. Equivalent to the "Delete an index" operation.\n- `clear`: delete all records from an index. Equivalent to the "Delete all records from an index operation".\n',
    default: undefined,
  },
)

export const BatchWriteParamsSchema = t.Object(
  {
    requests: t.Array(
      t.Object(
        {
          action: ActionSchema,
          body: t.Object(
            {},
            {
              example: {
                name: 'Betty Jane McCamey',
                company: 'Vita Foods Inc.',
                email: 'betty@mccamey.com',
              },
              description: 'Operation arguments (varies with specified `action`).',
            },
          ),
        },
        { additionalProperties: false, title: 'batchRequest' },
      ),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'batchWriteParams',
    description: 'Batch parameters.',
  },
)

export const ObjectIDsSchema = t.Array(t.String(), {
  example: ['record-1', 'record-2'],
  description: 'Unique record identifiers.',
})

export const BatchResponseSchema = t.Object(
  { taskID: TaskIDSchema, objectIDs: ObjectIDsSchema },
  { additionalProperties: false },
)

export const BaseIndexSettingsSchema = t.Object(
  {
    attributesForFaceting: t.Optional(
      t.Array(t.String(), {
        example: [
          'author',
          'filterOnly(isbn)',
          'searchable(edition)',
          'afterDistinct(category)',
          'afterDistinct(searchable(publisher))',
        ],
        description:
          'Attributes used for [faceting](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting).\n\nFacets are attributes that let you categorize search results.\nThey can be used for filtering search results.\nBy default, no attribute is used for faceting.\nAttribute names are case-sensitive.\n\n**Modifiers**\n\n- `filterOnly("ATTRIBUTE")`.\n  Allows the attribute to be used as a filter but doesn\'t evaluate the facet values.\n\n- `searchable("ATTRIBUTE")`.\n  Allows searching for facet values.\n\n- `afterDistinct("ATTRIBUTE")`.\n  Evaluates the facet count _after_ deduplication with `distinct`.\n  This ensures accurate facet counts.\n  You can apply this modifier to searchable facets: `afterDistinct(searchable(ATTRIBUTE))`.\n',
        default: [],
      }),
    ),
    replicas: t.Optional(
      t.Array(t.String(), {
        example: ['virtual(prod_products_price_asc)', 'dev_products_replica'],
        description:
          'Creates [replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas).\n\nReplicas are copies of a primary index with the same records but different settings, synonyms, or rules.\nIf you want to offer a different ranking or sorting of your search results, you\'ll use replica indices.\nAll index operations on a primary index are automatically forwarded to its replicas.\nTo add a replica index, you must provide the complete set of replicas to this parameter.\nIf you omit a replica from this list, the replica turns into a regular, standalone index that will no longer be synced with the primary index.\n\n**Modifier**\n\n- `virtual("REPLICA")`.\n  Create a virtual replica,\n  Virtual replicas don\'t increase the number of records and are optimized for [Relevant sorting](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n',
        default: [],
      }),
    ),
    paginationLimitedTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 20000,
        example: 100,
        description:
          "Maximum number of search results that can be obtained through pagination.\n\nHigher pagination limits might slow down your search.\nFor pagination limits above 1,000, the sorting of results beyond the 1,000th hit can't be guaranteed.\n",
        default: 1000,
      }),
    ),
    unretrievableAttributes: t.Optional(
      t.Array(t.String(), {
        example: ['total_sales'],
        description:
          "Attributes that can't be retrieved at query time.\n\nThis can be useful if you want to use an attribute for ranking or to [restrict access](https://www.algolia.com/doc/guides/security/api-keys/how-to/user-restricted-access-to-data),\nbut don't want to include it in the search results.\nAttribute names are case-sensitive.\n",
        default: [],
      }),
    ),
    disableTypoToleranceOnWords: t.Optional(
      t.Array(t.String(), {
        example: ['wheel', '1X2BCD'],
        description:
          'Creates a list of [words which require exact matches](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#turn-off-typo-tolerance-for-certain-words).\nThis also turns off [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) for the specified words.\n',
        default: [],
      }),
    ),
    attributesToTransliterate: t.Optional(
      t.Array(t.String(), {
        example: ['name', 'description'],
        description:
          'Attributes, for which you want to support [Japanese transliteration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#japanese-transliteration-and-type-ahead).\n\nTransliteration supports searching in any of the Japanese writing systems.\nTo support transliteration, you must set the indexing language to Japanese.\nAttribute names are case-sensitive.\n',
      }),
    ),
    camelCaseAttributes: t.Optional(
      t.Array(t.String(), {
        example: ['description'],
        description:
          'Attributes for which to split [camel case](https://wikipedia.org/wiki/Camel_case) words.\nAttribute names are case-sensitive.\n',
        default: [],
      }),
    ),
    decompoundedAttributes: t.Optional(
      t.Object(
        {},
        {
          example: { de: ['name'] },
          description:
            'Searchable attributes to which Algolia should apply [word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/how-to/customize-segmentation) (decompounding).\nAttribute names are case-sensitive.\n\nCompound words are formed by combining two or more individual words,\nand are particularly prevalent in Germanic languages—for example, "firefighter".\nWith decompounding, the individual components are indexed separately.\n\nYou can specify different lists for different languages.\nDecompounding is supported for these languages:\nDutch (`nl`), German (`de`), Finnish (`fi`), Danish (`da`), Swedish (`sv`), and Norwegian (`no`).\nDecompounding doesn\'t work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won\'t be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n',
          default: {},
        },
      ),
    ),
    indexLanguages: t.Optional(
      t.Array(SupportedLanguageSchema, {
        example: ['ja'],
        description:
          "Languages for language-specific processing steps, such as word detection and dictionary settings.\n\n**Always specify an indexing language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
        default: [],
      }),
    ),
    disablePrefixOnAttributes: t.Optional(
      t.Array(t.String(), {
        example: ['sku'],
        description:
          'Searchable attributes for which you want to turn off [prefix matching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/#adjust-prefix-search).\nAttribute names are case-sensitive.\n',
        default: [],
      }),
    ),
    allowCompressionOfIntegerArray: t.Optional(
      t.Boolean({
        description:
          'Whether arrays with exclusively non-negative integers should be compressed for better performance.\nIf true, the compressed arrays may be reordered.\n',
        default: false,
      }),
    ),
    numericAttributesForFiltering: t.Optional(
      t.Array(t.String(), {
        example: ['equalOnly(quantity)', 'popularity'],
        description:
          'Numeric attributes that can be used as [numerical filters](https://www.algolia.com/doc/guides/managing-results/rules/detecting-intent/how-to/applying-a-custom-filter-for-a-specific-query/#numerical-filters).\nAttribute names are case-sensitive.\n\nBy default, all numeric attributes are available as numerical filters.\nFor faster indexing, reduce the number of numeric attributes.\n\nTo turn off filtering for all numeric attributes, specify an attribute that doesn\'t exist in your index, such as `NO_NUMERIC_FILTERING`.\n\n**Modifier**\n\n- `equalOnly("ATTRIBUTE")`.\n  Support only filtering based on equality comparisons `=` and `!=`.\n',
        default: [],
      }),
    ),
    separatorsToIndex: t.Optional(
      t.String({
        example: '+#',
        description:
          'Control which non-alphanumeric characters are indexed.\n\nBy default, Algolia ignores [non-alphanumeric characters](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes/#handling-non-alphanumeric-characters) like hyphen (`-`), plus (`+`), and parentheses (`(`,`)`).\nTo include such characters, define them with `separatorsToIndex`.\n\nSeparators are all non-letter characters except spaces and currency characters, such as $€£¥.\n\nWith `separatorsToIndex`, Algolia treats separator characters as separate words.\nFor example, in a search for "Disney+", Algolia considers "Disney" and "+" as two separate words.\n',
        default: '',
      }),
    ),
    searchableAttributes: t.Optional(
      t.Array(t.String(), {
        example: ['title,alternative_title', 'author', 'unordered(text)', 'emails.personal'],
        description:
          'Attributes used for searching. Attribute names are case-sensitive.\n\nBy default, all attributes are searchable and the [Attribute](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#attribute) ranking criterion is turned off.\nWith a non-empty list, Algolia only returns results with matches in the selected attributes.\nIn addition, the Attribute ranking criterion is turned on: matches in attributes that are higher in the list of `searchableAttributes` rank first.\nTo make matches in two attributes rank equally, include them in a comma-separated string, such as `"title,alternate_title"`.\nAttributes with the same priority are always unordered.\n\nFor more information, see [Searchable attributes](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/setting-searchable-attributes).\n\n**Modifier**\n\n- `unordered("ATTRIBUTE")`.\n  Ignore the position of a match within the attribute.\n\nWithout a modifier, matches at the beginning of an attribute rank higher than matches at the end.\n',
        default: [],
      }),
    ),
    userData: t.Optional(UserDataSchema),
    customNormalization: t.Optional(
      t.Record(t.String(), t.Record(t.String(), t.String()), {
        example: { default: { ä: 'ae', ü: 'ue' } },
        description:
          "Characters and their normalized replacements.\nThis overrides Algolia's default [normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization).\n",
      }),
    ),
    attributeForDistinct: t.Optional(
      t.String({
        example: 'url',
        description:
          'Attribute that should be used to establish groups of results.\nAttribute names are case-sensitive.\n\nAll records with the same value for this attribute are considered a group.\nYou can combine `attributeForDistinct` with the `distinct` search parameter to control\nhow many items per group are included in the search results.\n\nIf you want to use the same attribute also for faceting, use the `afterDistinct` modifier of the `attributesForFaceting` setting.\nThis applies faceting _after_ deduplication, which will result in accurate facet counts.\n',
      }),
    ),
    maxFacetHits: t.Optional(MaxFacetHitsSchema),
    keepDiacriticsOnCharacters: t.Optional(
      t.String({
        example: 'øé',
        description:
          'Characters for which diacritics should be preserved.\n\nBy default, Algolia removes diacritics from letters.\nFor example, `é` becomes `e`. If this causes issues in your search,\nyou can specify characters that should keep their diacritics.\n',
        default: '',
      }),
    ),
    customRanking: t.Optional(
      t.Array(t.String(), {
        example: ['desc(popularity)', 'asc(price)'],
        description:
          'Attributes to use as [custom ranking](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking).\nAttribute names are case-sensitive.\n\nThe custom ranking attributes decide which items are shown first if the other ranking criteria are equal.\n\nRecords with missing values for your selected custom ranking attributes are always sorted last.\nBoolean attributes are sorted based on their alphabetical order.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nIf you use two or more custom ranking attributes,\n[reduce the precision](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking/how-to/controlling-custom-ranking-metrics-precision) of your first attributes,\nor the other attributes will never be applied.\n',
        default: [],
      }),
    ),
  },
  { additionalProperties: false },
)

export const IndexSettingsSchema = t.Intersect(
  [BaseIndexSettingsSchema, IndexSettingsAsSearchParamsSchema],
  { description: 'Index settings.' },
)

export const WithPrimarySchema = t.Object(
  {
    primary: t.Optional(
      t.String({
        description: 'Replica indices only: the name of the primary index for this replica.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SettingsResponseSchema = t.Intersect([IndexSettingsSchema, WithPrimarySchema])

export const SynonymTypeSchema = t.UnionEnum(
  [
    'synonym',
    'onewaysynonym',
    'altcorrection1',
    'altcorrection2',
    'placeholder',
    'oneWaySynonym',
    'altCorrection1',
    'altCorrection2',
  ],
  { example: 'onewaysynonym', description: 'Synonym type.', default: undefined },
)

export const SynonymHitSchema = t.Object(
  {
    objectID: t.String({
      example: 'synonymID',
      description: 'Unique identifier of a synonym object.',
    }),
    type: SynonymTypeSchema,
    synonyms: t.Optional(
      t.Array(t.String(), {
        example: ['vehicle', 'auto'],
        description: 'Words or phrases considered equivalent.',
      }),
    ),
    input: t.Optional(
      t.String({
        example: 'car',
        description:
          'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
      }),
    ),
    word: t.Optional(
      t.String({
        example: 'car',
        description:
          'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
      }),
    ),
    corrections: t.Optional(
      t.Array(t.String(), {
        example: ['vehicle', 'auto'],
        description: 'Words to be matched in records.',
      }),
    ),
    placeholder: t.Optional(
      t.String({
        example: '<Street>',
        description:
          '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
      }),
    ),
    replacements: t.Optional(
      t.Array(t.String(), {
        example: ['street', 'st'],
        description:
          'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
      }),
    ),
  },
  { additionalProperties: false, description: 'Synonym object.' },
)

export const IdSchema = t.String({
  example: '12',
  description: 'Unique identifier of a synonym object.',
})

export const SynonymHitsSchema = t.Array(SynonymHitSchema, { description: 'Matching synonyms.' })

export const SearchSynonymsResponseSchema = t.Object({
  hits: SynonymHitsSchema,
  nbHits: NbHitsSchema,
})

export const KeyStringSchema = t.String({
  example: '13ad45b4d0a2f6ea65ecbddf6aa260f2',
  description: 'API key.',
})

export const CreatedAtTimestampSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: 1656345570000,
  description: 'Timestamp when the object was created, in milliseconds since the Unix epoch.',
})

export const BaseGetApiKeyResponseSchema = t.Object(
  { value: KeyStringSchema, createdAt: CreatedAtTimestampSchema },
  { additionalProperties: false },
)

export const AclSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Access control list permissions.', default: undefined },
)

export const ApiKeySchema = t.Object(
  {
    acl: t.Array(AclSchema, {
      example: ['search', 'addObject'],
      description:
        "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
      default: [],
    }),
    description: t.Optional(
      t.String({
        example: 'Used for indexing by the CLI',
        description: 'Description of an API key to help you identify this API key.',
        default: '',
      }),
    ),
    indexes: t.Optional(
      t.Array(t.String(), {
        example: ['dev_*', 'prod_en_products'],
        description:
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        default: [],
      }),
    ),
    maxHitsPerQuery: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
        default: 0,
      }),
    ),
    maxQueriesPerIPPerHour: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
        default: 0,
      }),
    ),
    queryParameters: t.Optional(
      t.String({
        example: 'typoTolerance=strict&restrictSources=192.168.1.0/24',
        description:
          'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
        default: '',
      }),
    ),
    referers: t.Optional(
      t.Array(t.String(), {
        example: ['*algolia.com*'],
        description:
          'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
        default: [],
      }),
    ),
    validity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 86400,
        description:
          "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
        default: 0,
      }),
    ),
  },
  { additionalProperties: false, description: 'API key object.' },
)

export const GetApiKeyResponseSchema = t.Intersect([BaseGetApiKeyResponseSchema, ApiKeySchema])

export const AddApiKeyResponseSchema = t.Object(
  { key: KeyStringSchema, createdAt: CreatedAtSchema },
  { additionalProperties: false },
)

export const RuleIDSchema = t.String({
  title: 'objectID',
  description: 'Unique identifier of a rule object.',
})

export const AnchoringSchema = t.UnionEnum(['is', 'startsWith', 'endsWith', 'contains'], {
  description:
    'Which part of the search query the pattern should match:\n\n- `startsWith`. The pattern must match the beginning of the query.\n- `endsWith`. The pattern must match the end of the query.\n- `is`. The pattern must match the query exactly.\n- `contains`. The pattern must match anywhere in the query.\n\nEmpty queries are only allowed as patterns with `anchoring: is`.\n',
  default: undefined,
})

export const ContextSchema = t.String({
  pattern: '[A-Za-z0-9_-]+',
  example: 'mobile',
  description:
    'An additional restriction that only triggers the rule, when the search has the same value as `ruleContexts` parameter.\nFor example, if `context: mobile`, the rule is only triggered when the search request has a matching `ruleContexts: mobile`.\nA rule context must only contain alphanumeric characters.\n',
})

export const ConditionSchema = t.Object(
  {
    pattern: t.Optional(
      t.String({
        example: '{facet:genre}',
        description:
          'Query pattern that triggers the rule.\n\nYou can use either a literal string, or a special pattern `{facet:ATTRIBUTE}`, where `ATTRIBUTE` is a facet name.\nThe rule is triggered if the query matches the literal string or a value of the specified facet.\nFor example, with `pattern: {facet:genre}`, the rule is triggered when users search for a genre, such as "comedy".\n',
      }),
    ),
    anchoring: t.Optional(AnchoringSchema),
    alternatives: t.Optional(
      t.Boolean({
        description: 'Whether the pattern should match plurals, synonyms, and typos.',
        default: false,
      }),
    ),
    context: t.Optional(ContextSchema),
    filters: t.Optional(
      t.String({
        example: 'genre:comedy',
        description:
          "Filters that trigger the rule.\n\nYou can add filters using the syntax `facet:value` so that the rule is triggered, when the specific filter is selected.\nYou can use `filters` on its own or combine it with the `pattern` parameter.\nYou can't combine multiple filters with `OR` and you can't use numeric filters.\n",
      }),
    ),
  },
  { additionalProperties: false },
)

export const EditTypeSchema = t.UnionEnum(['remove', 'replace'], {
  description: 'Type of edit.',
  default: undefined,
})

export const EditSchema = t.Object(
  {
    type: t.Optional(EditTypeSchema),
    delete: t.Optional(
      t.String({ description: 'Text or patterns to remove from the query string.' }),
    ),
    insert: t.Optional(
      t.String({
        description: 'Text to be added in place of the deleted text inside the query string.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ConsequenceQueryObjectSchema = t.Object(
  {
    remove: t.Optional(
      t.Array(t.String(), { description: 'Words to remove from the search query.' }),
    ),
    edits: t.Optional(t.Array(EditSchema, { description: 'Changes to make to the search query.' })),
  },
  { additionalProperties: false },
)

export const ConsequenceQuerySchema = t.Union([ConsequenceQueryObjectSchema, t.String()], {
  description:
    'Replace or edit the search query.\n\nIf `consequenceQuery` is a string, the entire search query is replaced with that string.\nIf `consequenceQuery` is an object, it describes incremental edits made to the query.\n',
})

export const AutomaticFacetFilterSchema = t.Object(
  {
    facet: t.String({
      description:
        'Facet name to be applied as filter.\nThe name must match placeholders in the `pattern` parameter.\nFor example, with `pattern: {facet:genre}`, `automaticFacetFilters` must be `genre`.\n',
    }),
    score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Filter scores to give different weights to individual filters.',
        default: 1,
      }),
    ),
    disjunctive: t.Optional(
      t.Boolean({
        description:
          'Whether the filter is disjunctive or conjunctive.\n\nIf true the filter has multiple matches, multiple occurrences are combined with the logical `OR` operation.\nIf false, multiple occurrences are combined with the logical `AND` operation.\n',
        default: false,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Filter or optional filter to be applied to the search.',
  },
)

export const AutomaticFacetFiltersSchema = t.Union(
  [t.Array(AutomaticFacetFilterSchema), t.Array(t.String())],
  {
    description:
      'Filter to be applied to the search.\n\nYou can use this to respond to search queries that match a facet value.\nFor example, if users search for "comedy", which matches a facet value of the "genre" facet,\nyou can filter the results to show the top-ranked comedy movies.\n',
  },
)

export const ParamsSchema = t.Object(
  {
    query: t.Optional(ConsequenceQuerySchema),
    automaticFacetFilters: t.Optional(AutomaticFacetFiltersSchema),
    automaticOptionalFacetFilters: t.Optional(AutomaticFacetFiltersSchema),
    renderingContent: t.Optional(RenderingContentSchema),
  },
  {
    additionalProperties: false,
    description:
      'Parameters to apply to this search.\n\nYou can use all search parameters, plus special `automaticFacetFilters`, `automaticOptionalFacetFilters`, and `query`.\n',
  },
)

export const ConsequenceParamsSchema = t.Intersect([
  BaseSearchParamsWithoutQuerySchema,
  IndexSettingsAsSearchParamsSchema,
  ParamsSchema,
  SearchParamsAllowReRankingSchema,
])

export const PromotePositionSchema = t.Integer({
  maximum: 9007199254740991,
  example: 0,
  description: 'Position in the search results where you want to show the promoted records.',
})

export const PromoteObjectIDsSchema = t.Object(
  {
    objectIDs: t.Array(ObjectIDSchema, {
      maxItems: 100,
      description:
        'Object IDs of the records you want to promote.\n\nThe records are placed as a group at the `position`.\nFor example, if you want to promote four records to position `0`,\nthey will be the first four search results.\n',
    }),
    position: PromotePositionSchema,
  },
  { additionalProperties: false, title: 'objectIDs', description: 'Records to promote.' },
)

export const PromoteObjectIDSchema = t.Object(
  { objectID: ObjectIDSchema, position: PromotePositionSchema },
  { additionalProperties: false, title: 'objectID', description: 'Record to promote.' },
)

export const PromoteSchema = t.Union([PromoteObjectIDsSchema, PromoteObjectIDSchema])

export const ConsequenceSchema = t.Object(
  {
    params: t.Optional(ConsequenceParamsSchema),
    promote: t.Optional(
      t.Array(PromoteSchema, {
        maxItems: 300,
        description:
          'Records you want to pin to a specific position in the search results.\n\nYou can promote up to 300 records, either individually, or as groups of up to 100 records each.\n',
      }),
    ),
    filterPromotes: t.Optional(
      t.Boolean({
        description:
          'Determines whether promoted records must also match active filters for the consequence to apply.\n\nThis ensures user-applied filters take priority and irrelevant matches aren\'t shown.\nFor example, if you promote a record with `color: red` but the user filters for `color: blue`,\nthe "red" record won\'t be shown.\n\n> In the Algolia dashboard, when you use the **Pin an item** consequence, `filterPromotes` appears as the checkbox: **Pinned items must match active filters to be displayed.** For examples, see [Promote results with rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits/#promote-results-matching-active-filters).\n',
        default: false,
      }),
    ),
    hide: t.Optional(
      t.Array(
        t.Object(
          { objectID: ObjectIDSchema },
          {
            additionalProperties: false,
            title: 'consequenceHide',
            description: 'Object ID of the record to hide.',
          },
        ),
        { maxItems: 50, description: 'Records you want to hide from the search results.' },
      ),
    ),
    redirect: t.Optional(
      t.Object(
        {
          indexName: t.String({
            description: 'Name of the virtual replica index to redirect searches to.',
          }),
        },
        {
          additionalProperties: false,
          title: 'consequenceRedirect',
          description:
            'Redirect to a virtual replica index.\n\nThis consequence is only valid for rules with `scope: redirect`.\n',
        },
      ),
    ),
    userData: t.Optional(
      t.Object(
        {},
        {
          example: { settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' },
          description:
            "A JSON object with custom data that will be appended to the `userData` array in the response.\nThis object isn't interpreted by the API and is limited to 1&nbsp;kB of minified JSON.\n",
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Effect of the rule.\n\nFor more information, see [Consequences](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#consequences).\n',
  },
)

export const TimeRangeSchema = t.Object(
  {
    from: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Timestamp when the rule should start to be active, measured in seconds since the Unix epoch.',
      }),
    ),
    until: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Timestamp when the rule should stop to be active, measured in seconds since the Unix epoch.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RuleSchema = t.Object(
  {
    objectID: RuleIDSchema,
    conditions: t.Optional(
      t.Array(ConditionSchema, {
        minItems: 0,
        maxItems: 25,
        description:
          "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
      }),
    ),
    consequence: ConsequenceSchema,
    description: t.Optional(
      t.String({
        example: 'Display a promotional banner',
        description:
          "Description of the rule's purpose to help you distinguish between different rules.",
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Whether the rule is active.', default: true })),
    validity: t.Optional(
      t.Array(TimeRangeSchema, { description: 'Time periods when the rule is active.' }),
    ),
    tags: t.Optional(t.Array(t.String())),
    scope: t.Optional(t.String()),
    condition: t.Optional(ConditionSchema),
  },
  { additionalProperties: false, description: 'Rule object.' },
)

export const ParametersQuerySchema = t.String({
  description: 'Search query for rules.',
  default: '',
})

export const ParametersPageSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description:
    'Requested page of the API response.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
})

export const ParametersHitsPerPageSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  description:
    'Maximum number of hits per page.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
  default: 20,
})

export const DictionaryTypeSchema = t.UnionEnum(['plurals', 'stopwords', 'compounds'], {
  default: undefined,
})

export const DictionaryActionSchema = t.UnionEnum(['addEntry', 'deleteEntry'], {
  description: 'Actions to perform.',
  default: undefined,
})

export const DictionaryEntryStateSchema = t.UnionEnum(['enabled', 'disabled'], {
  description: 'Whether a dictionary entry is active.',
  default: 'enabled',
})

export const DictionaryEntryTypeSchema = t.UnionEnum(['custom', 'standard'], {
  description:
    'Whether a dictionary entry is provided by Algolia (standard), or has been added by you (custom).',
  default: undefined,
})

export const DictionaryEntrySchema = t.Object(
  {
    objectID: t.String({
      example: '828afd405e1f4fe950b6b98c2c43c032',
      description: 'Unique identifier for the dictionary entry.',
    }),
    language: t.Optional(SupportedLanguageSchema),
    word: t.Optional(
      t.String({
        example: 'the',
        description: 'Matching dictionary word for `stopwords` and `compounds` dictionaries.',
      }),
    ),
    words: t.Optional(
      t.Array(t.String(), {
        example: ['cheval', 'cheveaux'],
        description: 'Matching words in the `plurals` dictionary including declensions.',
      }),
    ),
    decomposition: t.Optional(
      t.Array(t.String(), {
        example: ['kopf', 'schmerz', 'tablette'],
        description: 'Invividual components of a compound word in the `compounds` dictionary.',
      }),
    ),
    state: t.Optional(DictionaryEntryStateSchema),
    type: t.Optional(DictionaryEntryTypeSchema),
  },
  { description: 'Dictionary entry.' },
)

export const SearchDictionaryEntriesResponseSchema = t.Object(
  {
    hits: t.Array(DictionaryEntrySchema, {
      description: 'Dictionary entries matching the search criteria.',
    }),
    page: ParametersPageSchema,
    nbHits: NbHitsSchema,
    nbPages: NbPagesSchema,
  },
  { additionalProperties: false },
)

export const StandardEntrySchema = t.Union([
  t.Record(t.String(), t.Boolean(), {
    example: { fr: false },
    description: 'Key-value pair of a language ISO code and a boolean value.',
  }),
  t.Null(),
])

export const StandardEntriesSchema = t.Object(
  {
    plurals: t.Optional(StandardEntrySchema),
    stopwords: t.Optional(StandardEntrySchema),
    compounds: t.Optional(StandardEntrySchema),
  },
  {
    additionalProperties: false,
    description:
      'Turn off the built-in Algolia stop words for specific languages.\nOnly `stopwords` is supported.\nThe keys of the `stopwords` object are [language ISO codes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages) of languages with a built-in stop-word dictionary.\n',
  },
)

export const DictionaryLanguageSchema = t.Union([
  t.Object(
    {
      nbCustomEntries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of custom dictionary entries.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        "Dictionary type. If `null`, this dictionary type isn't supported for the language.",
    },
  ),
  t.Null(),
])

export const LanguagesSchema = t.Object(
  {
    plurals: DictionaryLanguageSchema,
    stopwords: DictionaryLanguageSchema,
    compounds: DictionaryLanguageSchema,
  },
  { additionalProperties: false, description: 'Dictionary language.' },
)

export const UserIDSchema = t.String({
  pattern: '^[a-zA-Z0-9 \\-*.]+$',
  example: 'user1',
  description: 'Unique identifier of the user who makes the search request.',
})

export const UserIdSchema = t.Object(
  {
    userID: UserIDSchema,
    clusterName: t.String({
      example: 'c1-test',
      description: 'Cluster to which the user is assigned.',
    }),
    nbRecords: t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'Number of records belonging to the user.',
    }),
    dataSize: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Data size used by the user.',
    }),
  },
  { title: 'userID', description: 'Unique user ID.' },
)

export const ClusterNameSchema = t.String({ example: 'c11-test', description: 'Cluster name.' })

export const NbRecordsSchema = t.Integer({
  maximum: 9007199254740991,
  example: 3,
  description: 'Number of records in the cluster.',
})

export const DataSizeSchema = t.Integer({
  maximum: 9007199254740991,
  example: 481,
  description: 'Data size taken by all the users assigned to the cluster.',
})

export const SourceSchema = t.Object(
  {
    source: t.String({ example: '10.0.0.1/32', description: 'IP address range of the source.' }),
    description: t.Optional(
      t.String({ example: 'Server subnet', description: 'Source description.' }),
    ),
  },
  { description: 'Source.' },
)

export const SourcesSchema = t.Array(SourceSchema, { description: 'Sources.' })

export const LogTypeSchema = t.UnionEnum(['all', 'query', 'build', 'error'], { default: 'all' })

export const TaskStatusSchema = t.UnionEnum(['published', 'notPublished'], {
  description: 'Task status, `published` if the task is completed, `notPublished` otherwise.',
  default: undefined,
})

export const GetTaskResponseSchema = t.Object(
  {
    status: TaskStatusSchema,
    pendingTask: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the index has pending tasks. This value is deprecated and always `false`. Don't use it.",
        default: false,
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false, title: 'getTaskResponse' },
)

export const OperationTypeSchema = t.UnionEnum(['move', 'copy'], {
  example: 'copy',
  description: 'Operation to perform on the index.',
  default: undefined,
})

export const ScopeTypeSchema = t.UnionEnum(['settings', 'synonyms', 'rules'], {
  default: undefined,
})

export const FetchedIndexAbTestTargetSchema = t.Object(
  {
    indexName: t.String({
      example: 'movies',
      description: 'Index name to match. Use `*` to target the entire application.',
    }),
  },
  {
    title: 'abTestTarget',
    description: 'A/B test target criteria. Only present for v2 and later tests.',
  },
)

export const FetchedIndexAbTestVariantSchema = t.Object(
  {
    indexName: t.Optional(
      t.String({
        example: 'movies',
        description:
          'Index name of the variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
      }),
    ),
    percentage: t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'Percentage of search traffic routed to this variant.',
    }),
    customSearchParameters: t.Optional(
      t.String({
        description:
          'URL-encoded custom search parameters applied to this variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
      }),
    ),
    payload: t.Optional(
      t.Object(
        {},
        {
          description:
            "Type-specific configuration. Only present for v2 and later tests. Shape depends on the parent A/B test's `type`.",
        },
      ),
    ),
  },
  { title: 'abTestVariant', description: 'A/B test variant for an index.' },
)

export const FetchedIndexAbTestSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, example: 12345, description: 'A/B test ID.' }),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'A/B test schema version. Only present for v2 and later tests.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'index-configuration',
        description:
          'A/B test type. Only present for v2 and later tests. Currently always `index-configuration`.',
      }),
    ),
    target: t.Optional(FetchedIndexAbTestTargetSchema),
    variants: t.Array(FetchedIndexAbTestVariantSchema, { description: 'A/B test variants.' }),
  },
  {
    title: 'abTest',
    description: 'A/B test metadata. Only present if the index is part of an active A/B test.',
  },
)

export const FetchedIndexSchema = t.Object(
  {
    name: t.String({ example: 'movies', description: 'Index name.' }),
    createdAt: t.String({
      example: '2022-09-19T16:36:44.471Z',
      description: 'Index creation date. An empty string means that the index has no records.',
    }),
    updatedAt: UpdatedAtSchema,
    entries: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'Number of records contained in the index.',
    }),
    dataSize: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 48450,
      description: 'Number of bytes of the index in minified format.',
    }),
    fileSize: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 112927,
      description: 'Number of bytes of the index binary file.',
    }),
    lastBuildTimeS: t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: 'Last build time.',
    }),
    numberOfPendingTasks: t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of pending indexing operations. This value is deprecated and should not be used.',
      default: 0,
    }),
    pendingTask: t.Boolean({
      description:
        'A boolean which says whether the index has pending tasks. This value is deprecated and should not be used.',
      default: false,
    }),
    primary: t.Optional(
      t.String({
        example: 'T02',
        description:
          'Only present if the index is a replica. Contains the name of the related primary index.',
      }),
    ),
    replicas: t.Optional(
      t.Array(t.String(), {
        example: ['T02_push', 'T2replica'],
        description:
          'Only present if the index is a primary index with replicas. Contains the names of all linked replicas.',
      }),
    ),
    virtual: t.Optional(
      t.Boolean({
        description:
          'Only present if the index is a [virtual replica](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-an-index-alphabetically/#virtual-replicas).',
      }),
    ),
    abTest: t.Optional(FetchedIndexAbTestSchema),
    sourceABTest: t.Optional(
      t.String({
        example: 'movies_dev_a',
        description:
          'Name of the index that owns the A/B test configuration. Only present when this index participates in an A/B test configured on another index.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ListIndicesResponseSchema = t.Object(
  {
    items: t.Array(FetchedIndexSchema, { description: 'All indices in your Algolia application.' }),
    nbPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 100, description: 'Number of pages.' }),
    ),
  },
  { additionalProperties: false },
)

export const ApiKeyOperationSchema = t.UnionEnum(['add', 'delete', 'update'], {
  default: undefined,
})

export const SecuredApiKeyRestrictionsSchema = t.Object(
  {
    searchParams: t.Optional(SearchParamsObjectSchema),
    filters: t.Optional(
      t.String({
        description:
          'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
      }),
    ),
    validUntil: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
      }),
    ),
    restrictIndices: t.Optional(
      t.Array(t.String(), {
        description:
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
      }),
    ),
    restrictSources: t.Optional(
      t.String({
        example: '192.168.1.0/24',
        description:
          'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
      }),
    ),
    userToken: t.Optional(
      t.String({
        description:
          'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReplaceAllObjectsResponseSchema = t.Object(
  {
    copyOperationResponse: UpdatedAtResponseSchema,
    batchResponses: t.Array(BatchResponseSchema, {
      description: 'The response of the `batch` request(s).',
    }),
    moveOperationResponse: UpdatedAtResponseSchema,
  },
  { additionalProperties: false },
)

export const RunIDSchema = t.String({
  example: '6c02aeb1-775e-418e-870b-1faccd4b2c0f',
  description: 'Universally unique identifier (UUID) of a task run.',
})

export const EventIDSchema = t.String({
  example: '6c02aeb1-775e-418e-870b-1faccd4b2c0f',
  description: 'Universally unique identifier (UUID) of an event.',
})

export const EventStatusSchema = t.Union([
  t.UnionEnum(['created', 'started', 'retried', 'failed', 'succeeded', 'critical'], {
    default: undefined,
  }),
  t.Null(),
])

export const EventTypeSchema = t.UnionEnum(['fetch', 'record', 'log', 'transform'], {
  default: undefined,
})

export const PublishedAtSchema = t.String({
  description: 'Date and time when the resource was published, in RFC 3339 format.',
})

export const EventSchema = t.Object(
  {
    eventID: EventIDSchema,
    runID: RunIDSchema,
    status: EventStatusSchema,
    type: EventTypeSchema,
    batchSize: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      multipleOf: 1,
      example: 10,
      description: 'The extracted record batch size.',
    }),
    data: t.Optional(t.Union([t.Object({}), t.Null()])),
    publishedAt: PublishedAtSchema,
  },
  {
    additionalProperties: false,
    description: 'An event describe a step of the task execution flow.',
  },
)

export const CreatedAt2Schema = t.String({
  description: 'Date and time when the resource was created, in RFC 3339 format.',
})

export const WatchResponseSchema = t.Object(
  {
    runID: RunIDSchema,
    eventID: t.Optional(EventIDSchema),
    data: t.Optional(
      t.Array(t.Object({}), {
        description:
          'This field is always null when used with the Push endpoint.\nWhen used for a source discover or source validate run, it will include the sampled data of the source.\n',
      }),
    ),
    events: t.Optional(
      t.Array(EventSchema, {
        description: 'in case of error, observability events will be added to the response.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'a message describing the outcome of the operation that has been ran (push, discover or validate) run.',
      }),
    ),
    createdAt: t.Optional(CreatedAt2Schema),
  },
  { additionalProperties: false },
)

export const ReplaceAllObjectsWithTransformationResponseSchema = t.Object(
  {
    copyOperationResponse: UpdatedAtResponseSchema,
    watchResponses: t.Array(WatchResponseSchema, {
      description: 'The response of the `push` request(s).',
    }),
    moveOperationResponse: UpdatedAtResponseSchema,
  },
  { additionalProperties: false },
)
