import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BuiltInOperationTypeSchema = z
  .enum(['Increment', 'Decrement', 'Add', 'Remove', 'AddUnique', 'IncrementFrom', 'IncrementSet'])
  .meta({ description: 'How to change the attribute.' })

export type BuiltInOperationType = z.infer<typeof BuiltInOperationTypeSchema>

export const BuiltInOperationValueSchema = z.xor([
  z
    .string()
    .meta({
      description:
        'A string to append or remove for the `Add`, `Remove`, and `AddUnique` operations.',
    }),
  z.int().meta({ description: 'A number to add, remove, or append, depending on the operation.' }),
])

export type BuiltInOperationValue = z.infer<typeof BuiltInOperationValueSchema>

export const BuiltInOperationSchema = z
  .strictObject({ _operation: BuiltInOperationTypeSchema, value: BuiltInOperationValueSchema })
  .meta({ description: 'Update to perform on the attribute.' })

export type BuiltInOperation = z.infer<typeof BuiltInOperationSchema>

export const AttributeToUpdateSchema = z
  .xor([z.string(), BuiltInOperationSchema])
  .meta({ deprecated: true })

export type AttributeToUpdate = z.infer<typeof AttributeToUpdateSchema>

export const ErrorBaseSchema = z
  .looseObject({
    message: z
      .string()
      .meta({ examples: ['Invalid Application-Id or API-Key'] })
      .exactOptional(),
  })
  .meta({ description: 'Error.' })

export type ErrorBase = z.infer<typeof ErrorBaseSchema>

export const ParamsAsStringSchema = z
  .string()
  .default('')
  .meta({
    description: 'Search parameters as a URL-encoded query string.',
    examples: ['hitsPerPage=2&getRankingInfo=1'],
  })

export type ParamsAsString = z.infer<typeof ParamsAsStringSchema>

export const SearchParamsStringSchema = z
  .strictObject({ params: ParamsAsStringSchema.exactOptional() })
  .meta({ description: 'Search parameters as query string.' })

export type SearchParamsString = z.infer<typeof SearchParamsStringSchema>

export const QuerySchema = z.string().default('').meta({ description: 'Search query.' })

export type Query = z.infer<typeof QuerySchema>

export const SearchParamsQuerySchema = z.strictObject({ query: QuerySchema.exactOptional() })

export type SearchParamsQuery = z.infer<typeof SearchParamsQuerySchema>

export const SimilarQuerySchema = z
  .string()
  .default('')
  .meta({
    description:
      'Keywords to be used instead of the search query to conduct a more broader search.\nUsing the `similarQuery` parameter changes other settings\n- `queryType` is set to `prefixNone`.\n- `removeStopWords` is set to true.\n- `words` is set as the first ranking criterion.\n- All remaining words are treated as `optionalWords`.\nSince the `similarQuery` is supposed to do a broad search, they usually return many results.\nCombine it with `filters` to narrow down the list of results.\n',
    examples: ['comedy drama crime Macy Buscemi'],
  })

export type SimilarQuery = z.infer<typeof SimilarQuerySchema>

export const FiltersSchema = z
  .string()
  .meta({
    description:
      "Filter expression to only include items that match the filter criteria in the response.\n\nYou can use these filter expressions:\n\n- **Numeric filters.** `<facet> <op> <number>`, where `<op>` is one of `<`, `<=`, `=`, `!=`, `>`, `>=`.\n- **Ranges.** `<facet>:<lower> TO <upper>`, where `<lower>` and `<upper>` are the lower and upper limits of the range (inclusive).\n- **Facet filters.** `<facet>:<value>`, where `<facet>` is a facet attribute (case-sensitive) and `<value>` a facet value.\n- **Tag filters.** `_tags:<value>` or just `<value>` (case-sensitive).\n- **Boolean filters.** `<facet>: true | false`.\n\nYou can combine filters with `AND`, `OR`, and `NOT` operators with the following restrictions:\n\n- You can only combine filters of the same type with `OR`.\n  **Not supported:** `facet:value OR num > 3`.\n- You can't use `NOT` with combinations of filters.\n  **Not supported:** `NOT(facet:value OR facet:value)`\n- You can't combine conjunctions (`AND`) with `OR`.\n  **Not supported:** `facet:value OR (facet:value AND facet:value)`\n\nUse quotes if the facet attribute name or facet value contains spaces, keywords (`OR`, `AND`, `NOT`), or quotes.\nIf a facet attribute is an array, the filter matches if it matches at least one element of the array.\n\nFor more information, see [Filters](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering).\n",
    examples: ['(category:Book OR category:Ebook) AND _tags:published'],
  })

export type Filters = z.infer<typeof FiltersSchema>

type FacetFiltersType = FacetFiltersType[] | string

export const FacetFiltersSchema: z.ZodType<FacetFiltersType> = z
  .xor([z.array(z.lazy(() => FacetFiltersSchema)), z.string()])
  .meta({
    description:
      "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
    examples: [[['category:Book', 'category:-Movie'], 'author:John Doe']],
  })

export type FacetFilters = z.infer<typeof FacetFiltersSchema>

type OptionalFiltersType = OptionalFiltersType[] | string

export const OptionalFiltersSchema: z.ZodType<OptionalFiltersType> = z
  .xor([z.array(z.lazy(() => OptionalFiltersSchema)), z.string()])
  .meta({
    description:
      "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
    examples: [['category:Book', 'author:John Doe']],
  })

export type OptionalFilters = z.infer<typeof OptionalFiltersSchema>

type NumericFiltersType = NumericFiltersType[] | string

export const NumericFiltersSchema: z.ZodType<NumericFiltersType> = z
  .xor([z.array(z.lazy(() => NumericFiltersSchema)), z.string()])
  .meta({
    description:
      'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
    examples: [[['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000']],
  })

export type NumericFilters = z.infer<typeof NumericFiltersSchema>

type TagFiltersType = TagFiltersType[] | string

export const TagFiltersSchema: z.ZodType<TagFiltersType> = z
  .xor([z.array(z.lazy(() => TagFiltersSchema)), z.string()])
  .meta({
    description:
      "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
    examples: [[['Book', 'Movie'], 'SciFi']],
  })

export type TagFilters = z.infer<typeof TagFiltersSchema>

export const SumOrFiltersScoresSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
  })

export type SumOrFiltersScores = z.infer<typeof SumOrFiltersScoresSchema>

export const RestrictSearchableAttributesSchema = z
  .array(z.string())
  .default([])
  .meta({
    description:
      'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
    examples: [['title', 'author']],
  })

export type RestrictSearchableAttributes = z.infer<typeof RestrictSearchableAttributesSchema>

export const FacetingAfterDistinctSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
  })

export type FacetingAfterDistinct = z.infer<typeof FacetingAfterDistinctSchema>

export const PageSchema = z
  .int()
  .min(0)
  .default(0)
  .meta({ description: 'Page of search results to retrieve.' })

export type Page = z.infer<typeof PageSchema>

export const LengthSchema = z
  .int()
  .min(0)
  .max(1000)
  .meta({ description: 'Number of hits to retrieve (used in combination with `offset`).' })

export type Length = z.infer<typeof LengthSchema>

export const AroundLatLngSchema = z
  .string()
  .default('')
  .meta({
    description:
      'Coordinates for the center of a circle, expressed as a comma-separated string of latitude and longitude.\n\nOnly records included within a circle around this central location are included in the results.\nThe radius of the circle is determined by the `aroundRadius` and `minimumAroundRadius` settings.\nThis parameter is ignored if you also specify `insidePolygon` or `insideBoundingBox`.\n',
    examples: ['40.71,-74.01'],
  })

export type AroundLatLng = z.infer<typeof AroundLatLngSchema>

export const AroundLatLngViaIPSchema = z
  .boolean()
  .default(false)
  .meta({ description: "Whether to obtain the coordinates from the request's IP address." })

export type AroundLatLngViaIP = z.infer<typeof AroundLatLngViaIPSchema>

export const AroundRadiusAllSchema = z
  .literal('all')
  .meta({
    description: "Return all records with a valid `_geoloc` attribute. Don't filter by distance.",
  })

export type AroundRadiusAll = z.infer<typeof AroundRadiusAllSchema>

export const AroundRadiusSchema = z
  .xor([
    z
      .int()
      .min(1)
      .meta({ description: 'Maximum search radius around a central location in meters.' }),
    AroundRadiusAllSchema,
  ])
  .meta({
    description:
      'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
  })

export type AroundRadius = z.infer<typeof AroundRadiusSchema>

export const AroundPrecisionFromValueSchema = z.array(
  z
    .object({
      from: z
        .int()
        .meta({
          description:
            'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
          examples: [20],
        })
        .exactOptional(),
      value: z
        .int()
        .meta({
          description:
            'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
        })
        .exactOptional(),
    })
    .meta({
      description: 'Range object with lower and upper values in meters to define custom ranges.',
    }),
)

export type AroundPrecisionFromValue = z.infer<typeof AroundPrecisionFromValueSchema>

export const AroundPrecisionSchema = z
  .xor([
    z
      .int()
      .default(10)
      .meta({
        description:
          'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
      }),
    AroundPrecisionFromValueSchema,
  ])
  .meta({
    description:
      'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
  })

export type AroundPrecision = z.infer<typeof AroundPrecisionSchema>

export const MinimumAroundRadiusSchema = z
  .int()
  .min(1)
  .meta({
    description:
      "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
  })

export type MinimumAroundRadius = z.infer<typeof MinimumAroundRadiusSchema>

export const InsideBoundingBoxArraySchema = z.array(z.array(z.number()).length(4)).meta({
  description:
    'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
  examples: [
    [
      [47.3165, 4.9665, 47.3424, 5.0201],
      [40.9234, 2.1185, 38.643, 1.9916],
    ],
  ],
})

export type InsideBoundingBoxArray = z.infer<typeof InsideBoundingBoxArraySchema>

export const InsideBoundingBoxSchema = z.xor([z.string(), z.null(), InsideBoundingBoxArraySchema])

export type InsideBoundingBox = z.infer<typeof InsideBoundingBoxSchema>

export const InsidePolygonSchema = z.array(z.array(z.number()).min(6).max(20000)).meta({
  description:
    'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
  examples: [
    [
      [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
      [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
    ],
  ],
})

export type InsidePolygon = z.infer<typeof InsidePolygonSchema>

export const SupportedLanguageSchema = z
  .enum([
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
  ])
  .meta({ description: 'ISO code for a supported language.' })

export type SupportedLanguage = z.infer<typeof SupportedLanguageSchema>

export const NaturalLanguagesSchema = z
  .array(SupportedLanguageSchema)
  .default([])
  .meta({
    description:
      'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
  })

export type NaturalLanguages = z.infer<typeof NaturalLanguagesSchema>

export const RuleContextsSchema = z
  .array(z.string())
  .default([])
  .meta({
    description:
      'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
    examples: [['mobile']],
  })

export type RuleContexts = z.infer<typeof RuleContextsSchema>

export const PersonalizationImpactSchema = z
  .int()
  .min(0)
  .max(100)
  .default(100)
  .meta({
    description:
      'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
  })

export type PersonalizationImpact = z.infer<typeof PersonalizationImpactSchema>

export const UserTokenSchema = z
  .string()
  .meta({
    description:
      'Unique pseudonymous or anonymous user identifier.\n\nThis helps with analytics and click and conversion events.\nFor more information, see [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken).\n',
    examples: ['test-user-123'],
  })

export type UserToken = z.infer<typeof UserTokenSchema>

export const GetRankingInfoSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Whether the search response should include detailed ranking information.' })

export type GetRankingInfo = z.infer<typeof GetRankingInfoSchema>

export const SynonymsSchema = z
  .boolean()
  .default(true)
  .meta({ description: "Whether to take into account an index's synonyms for this search." })

export type Synonyms = z.infer<typeof SynonymsSchema>

export const ClickAnalyticsSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
  })

export type ClickAnalytics = z.infer<typeof ClickAnalyticsSchema>

export const AnalyticsSchema = z
  .boolean()
  .default(true)
  .meta({ description: 'Whether this search will be included in Analytics.' })

export type Analytics = z.infer<typeof AnalyticsSchema>

export const AnalyticsTagsSchema = z
  .array(z.string())
  .default([])
  .meta({
    description:
      'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
  })

export type AnalyticsTags = z.infer<typeof AnalyticsTagsSchema>

export const PercentileComputationSchema = z
  .boolean()
  .default(true)
  .meta({
    description: 'Whether to include this search when calculating processing-time percentiles.',
  })

export type PercentileComputation = z.infer<typeof PercentileComputationSchema>

export const EnableABTestSchema = z
  .boolean()
  .default(true)
  .meta({ description: 'Whether to enable A/B testing for this search.' })

export type EnableABTest = z.infer<typeof EnableABTestSchema>

export const BaseSearchParamsWithoutQuerySchema = z.strictObject({
  similarQuery: SimilarQuerySchema.exactOptional(),
  filters: FiltersSchema.exactOptional(),
  facetFilters: FacetFiltersSchema.exactOptional(),
  optionalFilters: OptionalFiltersSchema.exactOptional(),
  numericFilters: NumericFiltersSchema.exactOptional(),
  tagFilters: TagFiltersSchema.exactOptional(),
  sumOrFiltersScores: SumOrFiltersScoresSchema.exactOptional(),
  restrictSearchableAttributes: RestrictSearchableAttributesSchema.exactOptional(),
  facets: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
      examples: [['*']],
    })
    .exactOptional(),
  facetingAfterDistinct: FacetingAfterDistinctSchema.exactOptional(),
  page: PageSchema.exactOptional(),
  offset: z.int().meta({ description: 'Position of the first hit to retrieve.' }).exactOptional(),
  length: LengthSchema.exactOptional(),
  aroundLatLng: AroundLatLngSchema.exactOptional(),
  aroundLatLngViaIP: AroundLatLngViaIPSchema.exactOptional(),
  aroundRadius: AroundRadiusSchema.exactOptional(),
  aroundPrecision: AroundPrecisionSchema.exactOptional(),
  minimumAroundRadius: MinimumAroundRadiusSchema.exactOptional(),
  insideBoundingBox: InsideBoundingBoxSchema.exactOptional(),
  insidePolygon: InsidePolygonSchema.exactOptional(),
  naturalLanguages: NaturalLanguagesSchema.exactOptional(),
  ruleContexts: RuleContextsSchema.exactOptional(),
  personalizationImpact: PersonalizationImpactSchema.exactOptional(),
  userToken: UserTokenSchema.exactOptional(),
  getRankingInfo: GetRankingInfoSchema.exactOptional(),
  synonyms: SynonymsSchema.exactOptional(),
  clickAnalytics: ClickAnalyticsSchema.exactOptional(),
  analytics: AnalyticsSchema.exactOptional(),
  analyticsTags: AnalyticsTagsSchema.exactOptional(),
  percentileComputation: PercentileComputationSchema.exactOptional(),
  enableABTest: EnableABTestSchema.exactOptional(),
})

export type BaseSearchParamsWithoutQuery = z.infer<typeof BaseSearchParamsWithoutQuerySchema>

export const BaseSearchParamsSchema = z.intersection(
  SearchParamsQuerySchema,
  BaseSearchParamsWithoutQuerySchema,
)

export type BaseSearchParams = z.infer<typeof BaseSearchParamsSchema>

export const AttributesToRetrieveSchema = z
  .array(z.string())
  .default(['*'])
  .meta({
    description:
      'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
    examples: [['author', 'title', 'content']],
  })

export type AttributesToRetrieve = z.infer<typeof AttributesToRetrieveSchema>

export const RelevancyStrictnessSchema = z
  .int()
  .default(100)
  .meta({
    description:
      "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
    examples: [90],
  })

export type RelevancyStrictness = z.infer<typeof RelevancyStrictnessSchema>

export const AttributesToHighlightSchema = z
  .array(z.string())
  .meta({
    description:
      'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
    examples: [['author', 'title', 'conten', 'content']],
  })

export type AttributesToHighlight = z.infer<typeof AttributesToHighlightSchema>

export const AttributesToSnippetSchema = z
  .array(z.string())
  .default([])
  .meta({
    description:
      'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
    examples: [['content:80', 'description']],
  })

export type AttributesToSnippet = z.infer<typeof AttributesToSnippetSchema>

export const HighlightPreTagSchema = z
  .string()
  .default('<em>')
  .meta({
    description:
      'HTML tag to insert before the highlighted parts in all highlighted results and snippets.',
  })

export type HighlightPreTag = z.infer<typeof HighlightPreTagSchema>

export const HighlightPostTagSchema = z
  .string()
  .default('</em>')
  .meta({
    description:
      'HTML tag to insert after the highlighted parts in all highlighted results and snippets.',
  })

export type HighlightPostTag = z.infer<typeof HighlightPostTagSchema>

export const SnippetEllipsisTextSchema = z
  .string()
  .default('…')
  .meta({ description: 'String used as an ellipsis indicator when a snippet is truncated.' })

export type SnippetEllipsisText = z.infer<typeof SnippetEllipsisTextSchema>

export const RestrictHighlightAndSnippetArraysSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
  })

export type RestrictHighlightAndSnippetArrays = z.infer<
  typeof RestrictHighlightAndSnippetArraysSchema
>

export const HitsPerPageSchema = z
  .int()
  .min(1)
  .max(1000)
  .default(20)
  .meta({ description: 'Number of hits per page.' })

export type HitsPerPage = z.infer<typeof HitsPerPageSchema>

export const MinWordSizefor1TypoSchema = z
  .int()
  .default(4)
  .meta({
    description:
      'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
  })

export type MinWordSizefor1Typo = z.infer<typeof MinWordSizefor1TypoSchema>

export const MinWordSizefor2TyposSchema = z
  .int()
  .default(8)
  .meta({
    description:
      'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
  })

export type MinWordSizefor2Typos = z.infer<typeof MinWordSizefor2TyposSchema>

export const TypoToleranceEnumSchema = z
  .enum(['min', 'strict', 'true', 'false'])
  .meta({
    description:
      '- `min`. Return matches with the lowest number of typos.\n  For example, if you have matches without typos, only include those.\n  But if there are no matches without typos (with 1 typo), include matches with 1 typo (2 typos).\n- `strict`. Return matches with the two lowest numbers of typos.\n  With `strict`, the Typo ranking criterion is applied first in the `ranking` setting.\n',
  })

export type TypoToleranceEnum = z.infer<typeof TypoToleranceEnumSchema>

export const TypoToleranceSchema = z
  .xor([
    z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
      }),
    TypoToleranceEnumSchema,
  ])
  .meta({
    description:
      'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
  })

export type TypoTolerance = z.infer<typeof TypoToleranceSchema>

export const AllowTyposOnNumericTokensSchema = z
  .boolean()
  .default(true)
  .meta({
    description:
      'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
  })

export type AllowTyposOnNumericTokens = z.infer<typeof AllowTyposOnNumericTokensSchema>

export const DisableTypoToleranceOnAttributesSchema = z
  .array(z.string())
  .default([])
  .meta({
    description:
      'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
    examples: [['sku']],
  })

export type DisableTypoToleranceOnAttributes = z.infer<
  typeof DisableTypoToleranceOnAttributesSchema
>

export const BooleanStringSchema = z.enum(['true', 'false'])

export type BooleanString = z.infer<typeof BooleanStringSchema>

export const IgnorePluralsSchema = z
  .xor([
    z
      .array(SupportedLanguageSchema)
      .meta({
        description:
          'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
      }),
    BooleanStringSchema,
    z
      .boolean()
      .default(false)
      .meta({
        description:
          "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
      }),
  ])
  .meta({
    description:
      'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
    examples: [['ca', 'es']],
  })

export type IgnorePlurals = z.infer<typeof IgnorePluralsSchema>

export const RemoveStopWordsSchema = z
  .xor([
    z
      .array(SupportedLanguageSchema)
      .meta({
        description:
          'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
      }),
    z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
      }),
  ])
  .meta({
    description:
      'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
    examples: [['ca', 'es']],
  })

export type RemoveStopWords = z.infer<typeof RemoveStopWordsSchema>

export const QueryLanguagesSchema = z
  .array(SupportedLanguageSchema)
  .default([])
  .meta({
    description:
      "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
    examples: [['es']],
  })

export type QueryLanguages = z.infer<typeof QueryLanguagesSchema>

export const DecompoundQuerySchema = z
  .boolean()
  .default(true)
  .meta({
    description:
      "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
  })

export type DecompoundQuery = z.infer<typeof DecompoundQuerySchema>

export const EnableRulesSchema = z
  .boolean()
  .default(true)
  .meta({ description: 'Whether to enable rules.' })

export type EnableRules = z.infer<typeof EnableRulesSchema>

export const EnablePersonalizationSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Whether to enable Personalization.' })

export type EnablePersonalization = z.infer<typeof EnablePersonalizationSchema>

export const QueryTypeSchema = z
  .enum(['prefixLast', 'prefixAll', 'prefixNone'])
  .default('prefixLast')
  .meta({
    description:
      'Determines if and how query words are interpreted as prefixes.\n\nBy default, only the last query word is treated as a prefix (`prefixLast`).\nTo turn off prefix search, use `prefixNone`.\nAvoid `prefixAll`, which treats all query words as prefixes.\nThis might lead to counterintuitive results and makes your search slower.\n\nFor more information, see [Prefix searching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/prefix-searching).\n',
  })

export type QueryType = z.infer<typeof QueryTypeSchema>

export const RemoveWordsIfNoResultsSchema = z
  .enum(['none', 'lastWords', 'firstWords', 'allOptional'])
  .default('none')
  .meta({
    description:
      "Strategy for removing words from the query when it doesn't return any results.\nThis helps to avoid returning empty search results.\n\n- `none`.\n  No words are removed when a query doesn't return results.\n\n- `lastWords`.\n  Treat the last (then second to last, then third to last) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `firstWords`.\n  Treat the first (then second, then third) word as optional,\n  until there are results or at most 5 words have been removed.\n\n- `allOptional`.\n  Treat all words as optional.\n\nFor more information, see [Remove words to improve results](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/in-depth/why-use-remove-words-if-no-results).\n",
    examples: ['firstWords'],
  })

export type RemoveWordsIfNoResults = z.infer<typeof RemoveWordsIfNoResultsSchema>

export const ModeSchema = z
  .enum(['neuralSearch', 'keywordSearch'])
  .default('keywordSearch')
  .meta({
    description:
      'Search mode the index will use to query for results.\n\nThis setting only applies to indices, for which Algolia enabled NeuralSearch for you.\n',
  })

export type Mode = z.infer<typeof ModeSchema>

export const SemanticSearchSchema = z
  .object({
    eventSources: z
      .xor([
        z
          .array(z.string())
          .meta({
            description:
              'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
          }),
        z.null(),
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
  })

export type SemanticSearch = z.infer<typeof SemanticSearchSchema>

export const AdvancedSyntaxSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
  })

export type AdvancedSyntax = z.infer<typeof AdvancedSyntaxSchema>

export const OptionalWordsArraySchema = z
  .array(z.string())
  .default([])
  .meta({
    description:
      'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
    examples: [['blue', 'iphone case']],
  })

export type OptionalWordsArray = z.infer<typeof OptionalWordsArraySchema>

export const OptionalWordsSchema = z
  .xor([z.string(), z.null(), OptionalWordsArraySchema])
  .meta({
    description:
      'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
  })

export type OptionalWords = z.infer<typeof OptionalWordsSchema>

export const DisableExactOnAttributesSchema = z
  .array(z.string())
  .default([])
  .meta({
    description:
      'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
    examples: [['description']],
  })

export type DisableExactOnAttributes = z.infer<typeof DisableExactOnAttributesSchema>

export const ExactOnSingleWordQuerySchema = z
  .enum(['attribute', 'none', 'word'])
  .default('attribute')
  .meta({
    description:
      'Determines how the [Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes) is computed when the search query has only one word.\n\n- `attribute`.\n  The Exact ranking criterion is 1 if the query word and attribute value are the same.\n  For example, a search for "road" will match the value "road", but not "road trip".\n\n- `none`.\n  The Exact ranking criterion is ignored on single-word searches.\n\n- `word`.\n  The Exact ranking criterion is 1 if the query word is found in the attribute value.\n  The query word must have at least 3 characters and must not be a stop word.\n  Only exact matches will be highlighted,\n  partial and prefix matches won\'t.\n',
  })

export type ExactOnSingleWordQuery = z.infer<typeof ExactOnSingleWordQuerySchema>

export const AlternativesAsExactSchema = z.enum([
  'ignorePlurals',
  'singleWordSynonym',
  'multiWordsSynonym',
  'ignoreConjugations',
])

export type AlternativesAsExact = z.infer<typeof AlternativesAsExactSchema>

export const IndexSettingsAlternativesAsExactSchema = z
  .array(AlternativesAsExactSchema)
  .default(['ignorePlurals', 'singleWordSynonym'])
  .meta({
    description:
      'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
  })

export type IndexSettingsAlternativesAsExact = z.infer<
  typeof IndexSettingsAlternativesAsExactSchema
>

export const AdvancedSyntaxFeaturesSchema = z.enum(['exactPhrase', 'excludeWords'])

export type AdvancedSyntaxFeatures = z.infer<typeof AdvancedSyntaxFeaturesSchema>

export const IndexSettingsAdvancedSyntaxFeaturesSchema = z
  .array(AdvancedSyntaxFeaturesSchema)
  .default(['exactPhrase', 'excludeWords'])
  .meta({
    description:
      'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
  })

export type IndexSettingsAdvancedSyntaxFeatures = z.infer<
  typeof IndexSettingsAdvancedSyntaxFeaturesSchema
>

export const DistinctSchema = z
  .xor([
    z
      .boolean()
      .meta({
        description:
          'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
      }),
    z
      .int()
      .min(0)
      .max(4)
      .default(0)
      .meta({
        description:
          "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
      }),
  ])
  .meta({
    description:
      'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
    examples: [1],
  })

export type Distinct = z.infer<typeof DistinctSchema>

export const ReplaceSynonymsInHighlightSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
  })

export type ReplaceSynonymsInHighlight = z.infer<typeof ReplaceSynonymsInHighlightSchema>

export const MinProximitySchema = z
  .int()
  .min(1)
  .max(7)
  .default(1)
  .meta({
    description:
      'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
  })

export type MinProximity = z.infer<typeof MinProximitySchema>

export const ResponseFieldsSchema = z
  .array(z.string())
  .default(['*'])
  .meta({
    description:
      "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
  })

export type ResponseFields = z.infer<typeof ResponseFieldsSchema>

export const MaxValuesPerFacetSchema = z
  .int()
  .max(1000)
  .default(100)
  .meta({ description: 'Maximum number of facet values to return for each facet.' })

export type MaxValuesPerFacet = z.infer<typeof MaxValuesPerFacetSchema>

export const SortFacetValuesBySchema = z
  .string()
  .default('count')
  .meta({
    description:
      "Order in which to retrieve facet values.\n- `count`.\n  Facet values are retrieved by decreasing count.\n  The count is the number of matching records containing this facet value.\n- `alpha`.\n  Retrieve facet values alphabetically.\nThis setting doesn't influence how facet values are displayed in your UI (see `renderingContent`).\nFor more information, see [facet value display](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/facet-display/js).\n",
  })

export type SortFacetValuesBy = z.infer<typeof SortFacetValuesBySchema>

export const AttributeCriteriaComputedByMinProximitySchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
  })

export type AttributeCriteriaComputedByMinProximity = z.infer<
  typeof AttributeCriteriaComputedByMinProximitySchema
>

export const AttributeCriteriaComputedBySchema = z
  .enum(['minProximity', 'best', 'sum'])
  .default('best')
  .meta({
    description:
      "Strategy for computing the Attribute ranking criterion.\nThis mainly affects multi-word queries with matches in more than one attribute.\n\nThe `ranking` setting decides whether `best` takes effect.\nWhen Attribute comes after Proximity, which is the default order, the engine always uses the `minProximity` strategy and ignores `best`.\nTo select `best`, move Attribute before Proximity in `ranking`.\nThe `sum` strategy applies in both orders.\n\n- `minProximity`.\n  Pick the best matching attribute from the attributes that form the best proximity score.\n  On an ordered attribute, the match position breaks ties.\n- `best`.\n  Pick the best matching attribute from all attributes that match any query word.\n  On an ordered attribute, the match position breaks ties.\n- `sum`.\n  Add up a score for every query word instead of picking one attribute.\n  Each word's score comes from the attribute it matched, and from its position in that attribute when the attribute is ordered.\n  A query word that matches nothing adds a large penalty.\n  A record with a lower total ranks higher.\n  A record therefore cannot rank high only because one word of a multi-word query matched a top attribute.\n  Use `sum` with short, relevant attributes, and set long-text attributes to unordered.\n",
  })

export type AttributeCriteriaComputedBy = z.infer<typeof AttributeCriteriaComputedBySchema>

export const OrderSchema = z
  .array(z.string())
  .meta({
    description:
      'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
  })

export type Order = z.infer<typeof OrderSchema>

export const FacetsSchema = z
  .strictObject({ order: OrderSchema.exactOptional() })
  .meta({ description: 'Order of facet names.' })

export type Facets = z.infer<typeof FacetsSchema>

export const SortRemainingBySchema = z
  .enum(['count', 'alpha', 'hidden'])
  .meta({
    description:
      "Order of facet values that aren't explicitly positioned with the `order` setting.\n\n- `count`.\n  Order remaining facet values by decreasing count.\n  The count is the number of matching records containing this facet value.\n\n- `alpha`.\n  Sort facet values alphabetically.\n\n- `hidden`.\n  Don't show facet values that aren't explicitly positioned.\n",
  })

export type SortRemainingBy = z.infer<typeof SortRemainingBySchema>

export const HideSchema = z.array(z.string()).meta({ description: 'Hide facet values.' })

export type Hide = z.infer<typeof HideSchema>

export const ValueSchema = z.strictObject({
  order: OrderSchema.exactOptional(),
  sortRemainingBy: SortRemainingBySchema.exactOptional(),
  hide: HideSchema.exactOptional(),
})

export type Value = z.infer<typeof ValueSchema>

export const ValuesSchema = z
  .record(z.string(), ValueSchema)
  .meta({ description: 'Order of facet values. One object for each facet.' })

export type Values = z.infer<typeof ValuesSchema>

export const FacetOrderingSchema = z
  .strictObject({ facets: FacetsSchema.exactOptional(), values: ValuesSchema.exactOptional() })
  .meta({ description: 'Order of facet names and facet values in your UI.' })

export type FacetOrdering = z.infer<typeof FacetOrderingSchema>

export const RedirectURLSchema = z
  .strictObject({ url: z.string().exactOptional() })
  .meta({ description: 'The redirect rule container.' })

export type RedirectURL = z.infer<typeof RedirectURLSchema>

export const BannerImageUrlSchema = z
  .strictObject({ url: z.string().exactOptional() })
  .meta({ description: 'URL for an image to show inside a banner.' })

export type BannerImageUrl = z.infer<typeof BannerImageUrlSchema>

export const BannerImageSchema = z
  .strictObject({
    urls: z.array(BannerImageUrlSchema).exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'Image to show inside a banner.' })

export type BannerImage = z.infer<typeof BannerImageSchema>

export const BannerLinkSchema = z
  .strictObject({ url: z.string().exactOptional() })
  .meta({ description: 'Link for a banner defined in the Merchandising Studio.' })

export type BannerLink = z.infer<typeof BannerLinkSchema>

export const BannerSchema = z
  .strictObject({
    image: BannerImageSchema.exactOptional(),
    link: BannerLinkSchema.exactOptional(),
  })
  .meta({ description: 'Banner with image and link to redirect users.' })

export type Banner = z.infer<typeof BannerSchema>

export const BannersSchema = z
  .array(BannerSchema)
  .meta({ description: 'Banners defined in the Merchandising Studio for a given search.' })

export type Banners = z.infer<typeof BannersSchema>

export const ResultCardSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Whether to show the Result Card for the current search.' })
      .exactOptional(),
  })
  .meta({ description: 'Agent Studio Result Card to display for a given search.' })

export type ResultCard = z.infer<typeof ResultCardSchema>

export const WidgetsSchema = z
  .strictObject({
    banners: BannersSchema.exactOptional(),
    resultCard: ResultCardSchema.exactOptional(),
  })
  .meta({ description: 'Widgets returned from any rules that are applied to the current search.' })

export type Widgets = z.infer<typeof WidgetsSchema>

export const RenderingContentSchema = z
  .strictObject({
    facetOrdering: FacetOrderingSchema.exactOptional(),
    redirect: RedirectURLSchema.exactOptional(),
    widgets: WidgetsSchema.exactOptional(),
  })
  .meta({
    description:
      'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
  })

export type RenderingContent = z.infer<typeof RenderingContentSchema>

export const EnableReRankingSchema = z
  .boolean()
  .default(true)
  .meta({
    description:
      'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
  })

export type EnableReRanking = z.infer<typeof EnableReRankingSchema>

type ReRankingApplyFilterType = ReRankingApplyFilterType[] | string

export const ReRankingApplyFilterSchema: z.ZodType<ReRankingApplyFilterType> = z
  .xor([z.array(z.lazy(() => ReRankingApplyFilterSchema)), z.string()])
  .meta({
    description:
      'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
  })

export type ReRankingApplyFilter = z.infer<typeof ReRankingApplyFilterSchema>

export const IndexSettingsAsSearchParamsSchema = z.strictObject({
  attributesToRetrieve: AttributesToRetrieveSchema.exactOptional(),
  ranking: z
    .array(z.string())
    .default(['typo', 'geo', 'words', 'filters', 'proximity', 'attribute', 'exact', 'custom'])
    .meta({
      description:
        'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
    })
    .exactOptional(),
  relevancyStrictness: RelevancyStrictnessSchema.exactOptional(),
  attributesToHighlight: AttributesToHighlightSchema.exactOptional(),
  attributesToSnippet: AttributesToSnippetSchema.exactOptional(),
  highlightPreTag: HighlightPreTagSchema.exactOptional(),
  highlightPostTag: HighlightPostTagSchema.exactOptional(),
  snippetEllipsisText: SnippetEllipsisTextSchema.exactOptional(),
  restrictHighlightAndSnippetArrays: RestrictHighlightAndSnippetArraysSchema.exactOptional(),
  hitsPerPage: HitsPerPageSchema.exactOptional(),
  minWordSizefor1Typo: MinWordSizefor1TypoSchema.exactOptional(),
  minWordSizefor2Typos: MinWordSizefor2TyposSchema.exactOptional(),
  typoTolerance: TypoToleranceSchema.exactOptional(),
  allowTyposOnNumericTokens: AllowTyposOnNumericTokensSchema.exactOptional(),
  disableTypoToleranceOnAttributes: DisableTypoToleranceOnAttributesSchema.exactOptional(),
  ignorePlurals: IgnorePluralsSchema.exactOptional(),
  removeStopWords: RemoveStopWordsSchema.exactOptional(),
  queryLanguages: QueryLanguagesSchema.exactOptional(),
  decompoundQuery: DecompoundQuerySchema.exactOptional(),
  enableRules: EnableRulesSchema.exactOptional(),
  enablePersonalization: EnablePersonalizationSchema.exactOptional(),
  queryType: QueryTypeSchema.exactOptional(),
  removeWordsIfNoResults: RemoveWordsIfNoResultsSchema.exactOptional(),
  mode: ModeSchema.exactOptional(),
  semanticSearch: SemanticSearchSchema.exactOptional(),
  advancedSyntax: AdvancedSyntaxSchema.exactOptional(),
  optionalWords: OptionalWordsSchema.exactOptional(),
  disableExactOnAttributes: DisableExactOnAttributesSchema.exactOptional(),
  exactOnSingleWordQuery: ExactOnSingleWordQuerySchema.exactOptional(),
  alternativesAsExact: IndexSettingsAlternativesAsExactSchema.exactOptional(),
  advancedSyntaxFeatures: IndexSettingsAdvancedSyntaxFeaturesSchema.exactOptional(),
  distinct: DistinctSchema.exactOptional(),
  replaceSynonymsInHighlight: ReplaceSynonymsInHighlightSchema.exactOptional(),
  minProximity: MinProximitySchema.exactOptional(),
  responseFields: ResponseFieldsSchema.exactOptional(),
  maxValuesPerFacet: MaxValuesPerFacetSchema.exactOptional(),
  sortFacetValuesBy: SortFacetValuesBySchema.exactOptional(),
  attributeCriteriaComputedByMinProximity:
    AttributeCriteriaComputedByMinProximitySchema.exactOptional(),
  attributeCriteriaComputedBy: AttributeCriteriaComputedBySchema.exactOptional(),
  renderingContent: RenderingContentSchema.exactOptional(),
  enableReRanking: EnableReRankingSchema.exactOptional(),
  reRankingApplyFilter: z.xor([ReRankingApplyFilterSchema, z.null()]).exactOptional(),
})

export type IndexSettingsAsSearchParams = z.infer<typeof IndexSettingsAsSearchParamsSchema>

export const AllowReRankingOnPersonalizationSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
  })

export type AllowReRankingOnPersonalization = z.infer<typeof AllowReRankingOnPersonalizationSchema>

export const SearchParamsAllowReRankingSchema = z.strictObject({
  allowReRankingOnPersonalization: AllowReRankingOnPersonalizationSchema.exactOptional(),
})

export type SearchParamsAllowReRanking = z.infer<typeof SearchParamsAllowReRankingSchema>

export const SearchParamsObjectSchema = z
  .intersection(
    z.intersection(BaseSearchParamsSchema, IndexSettingsAsSearchParamsSchema),
    SearchParamsAllowReRankingSchema,
  )
  .meta({
    description: 'Each parameter value, including the `query` must not be larger than 512 bytes.',
  })

export type SearchParamsObject = z.infer<typeof SearchParamsObjectSchema>

export const SearchParamsSchema = z.xor([SearchParamsStringSchema, SearchParamsObjectSchema])

export type SearchParams = z.infer<typeof SearchParamsSchema>

export const ProcessingTimeMSSchema = z
  .int()
  .meta({
    description: 'Time the server took to process the request, in milliseconds.',
    examples: [20],
  })

export type ProcessingTimeMS = z.infer<typeof ProcessingTimeMSSchema>

export const RedirectRuleIndexMetadataSchema = z.object({
  source: z.string().meta({ description: 'Source index for the redirect rule.' }),
  dest: z.string().meta({ description: 'Destination index for the redirect rule.' }),
  reason: z.string().meta({ description: 'Reason for the redirect rule.' }),
  succeed: z.boolean().meta({ description: 'Redirect rule status.' }),
  data: z.object({ ruleObjectID: z.string() }).meta({ description: 'Redirect rule data.' }),
})

export type RedirectRuleIndexMetadata = z.infer<typeof RedirectRuleIndexMetadataSchema>

export const UserDataSchema = z
  .any()
  .default({})
  .meta({
    description: 'An object with custom data.\n\nYou can store up to 32kB as custom data.\n',
    examples: [{ settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' }],
  })

export type UserData = z.infer<typeof UserDataSchema>

export const BaseSearchResponseSchema = z.looseObject({
  abTestID: z
    .int()
    .meta({
      description:
        'A/B test ID. This is only included in the response for indices that are part of an A/B test.',
    })
    .exactOptional(),
  abTestVariantID: z
    .int()
    .min(1)
    .meta({
      description:
        'Variant ID. This is only included in the response for indices that are part of an A/B test.',
    })
    .exactOptional(),
  aroundLatLng: z
    .string()
    .regex(/^(-?\d+(\.\d+)?),\s*(-?\d+(\.\d+)?)$/)
    .meta({ description: 'Computed geographical location.', examples: ['40.71,-74.01'] })
    .exactOptional(),
  automaticRadius: z
    .string()
    .meta({ description: 'Distance from a central coordinate provided by `aroundLatLng`.' })
    .exactOptional(),
  exhaustive: z
    .object({
      facetsCount: z
        .boolean()
        .meta({
          description:
            'Whether the facet count is exhaustive (`true`) or approximate (`false`). See the [related discussion](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
        })
        .exactOptional(),
      facetValues: z
        .boolean()
        .meta({ description: 'The value is `false` if not all facet values are retrieved.' })
        .exactOptional(),
      nbHits: z
        .boolean()
        .meta({
          description:
            'Whether the `nbHits` is exhaustive (`true`) or approximate (`false`). When the query takes more than 50ms to be processed, the engine makes an approximation. This can happen when using complex filters on millions of records, when typo-tolerance was not exhaustive, or when enough hits have been retrieved (for example, after the engine finds 10,000 exact matches). `nbHits` is reported as non-exhaustive whenever an approximation is made, even if the approximation didn’t, in the end, impact the exhaustivity of the query.',
        })
        .exactOptional(),
      rulesMatch: z
        .boolean()
        .meta({
          description:
            'Rules matching exhaustivity. The value is `false` if rules were enable for this query, and could not be fully processed due a timeout. This is generally caused by the number of alternatives (such as typos) which is too large.',
        })
        .exactOptional(),
      typo: z
        .boolean()
        .meta({
          description:
            'Whether the typo search was exhaustive (`true`) or approximate (`false`). An approximation is done when the typo search query part takes more than 10% of the query budget (ie. 5ms by default) to be processed (this can happen when a lot of typo alternatives exist for the query). This field will not be included when typo-tolerance is entirely disabled.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Whether certain properties of the search response are calculated exhaustive (exact) or approximated.',
    })
    .exactOptional(),
  appliedRules: z
    .array(z.object({}))
    .meta({ description: 'Rules applied to the query.' })
    .exactOptional(),
  exhaustiveFacetsCount: z
    .boolean()
    .meta({
      description: 'See the `facetsCount` field of the `exhaustive` object in the response.',
      deprecated: true,
    })
    .exactOptional(),
  exhaustiveNbHits: z
    .boolean()
    .meta({
      description: 'See the `nbHits` field of the `exhaustive` object in the response.',
      deprecated: true,
    })
    .exactOptional(),
  exhaustiveTypo: z
    .boolean()
    .meta({
      description: 'See the `typo` field of the `exhaustive` object in the response.',
      deprecated: true,
    })
    .exactOptional(),
  facets: z
    .record(z.string(), z.record(z.string(), z.int()))
    .meta({ description: 'Facet counts.', examples: [{ category: { food: 1, tech: 42 } }] })
    .exactOptional(),
  facets_stats: z
    .record(
      z.string(),
      z.object({
        min: z.number().meta({ description: 'Minimum value in the results.' }).exactOptional(),
        max: z.number().meta({ description: 'Maximum value in the results.' }).exactOptional(),
        avg: z
          .number()
          .meta({ description: 'Average facet value in the results.' })
          .exactOptional(),
        sum: z.number().meta({ description: 'Sum of all values in the results.' }).exactOptional(),
      }),
    )
    .meta({ description: 'Statistics for numerical facets.' })
    .exactOptional(),
  index: z
    .string()
    .meta({ description: 'Index name used for the query.', examples: ['indexName'] })
    .exactOptional(),
  indexUsed: z
    .string()
    .meta({
      description:
        "Index name used for the query. During A/B testing, the targeted index isn't always the index used by the query.",
      examples: ['indexNameAlt'],
    })
    .exactOptional(),
  message: z.string().meta({ description: 'Warnings about the query.' }).exactOptional(),
  nbSortedHits: z
    .int()
    .meta({
      description: 'Number of hits selected and sorted by the relevant sort algorithm.',
      examples: [20],
    })
    .exactOptional(),
  parsedQuery: z
    .string()
    .meta({
      description:
        'Post-[normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/#what-does-normalization-mean) query string that will be searched.',
      examples: ['george clo'],
    })
    .exactOptional(),
  processingTimeMS: ProcessingTimeMSSchema.exactOptional(),
  processingTimingsMS: z
    .object({})
    .meta({
      description:
        'Experimental. List of processing steps and their times, in milliseconds. You can use this list to investigate performance issues.',
    })
    .exactOptional(),
  queryAfterRemoval: z
    .string()
    .meta({
      description:
        'Markup text indicating which parts of the original query have been removed to retrieve a non-empty result set.',
    })
    .exactOptional(),
  redirect: z
    .object({ index: z.array(RedirectRuleIndexMetadataSchema).exactOptional() })
    .meta({
      description:
        '[Redirect results to a URL](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/redirects), this this parameter is for internal use only.\n',
    })
    .exactOptional(),
  renderingContent: RenderingContentSchema.exactOptional(),
  serverTimeMS: z
    .int()
    .meta({
      description: 'Time the server took to process the request, in milliseconds.',
      examples: [20],
    })
    .exactOptional(),
  serverUsed: z
    .string()
    .meta({
      description: 'Host name of the server that processed the request.',
      examples: ['c2-uk-3.algolia.net'],
    })
    .exactOptional(),
  userData: UserDataSchema.exactOptional(),
  queryID: z
    .string()
    .meta({
      description:
        'Unique identifier for the query. This is used for [click analytics](https://www.algolia.com/doc/guides/analytics/click-analytics).',
      examples: ['a00dbc80a8d13c4565a442e7e2dca80a'],
    })
    .exactOptional(),
  _automaticInsights: z
    .boolean()
    .meta({ description: 'Whether automatic events collection is enabled for the application.' })
    .exactOptional(),
})

export type BaseSearchResponse = z.infer<typeof BaseSearchResponseSchema>

export const NbHitsSchema = z
  .int()
  .meta({ description: 'Number of results (hits).', examples: [20] })

export type NbHits = z.infer<typeof NbHitsSchema>

export const NbPagesSchema = z
  .int()
  .meta({ description: 'Number of pages of results.', examples: [1] })

export type NbPages = z.infer<typeof NbPagesSchema>

export const SearchPaginationSchema = z.strictObject({
  page: PageSchema.exactOptional(),
  nbHits: NbHitsSchema.exactOptional(),
  nbPages: NbPagesSchema.exactOptional(),
  hitsPerPage: HitsPerPageSchema.exactOptional(),
})

export type SearchPagination = z.infer<typeof SearchPaginationSchema>

export const ObjectIDSchema = z
  .string()
  .meta({ description: 'Unique record identifier.', examples: ['test-record-123'] })

export type ObjectID = z.infer<typeof ObjectIDSchema>

export const HighlightedValueSchema = z
  .string()
  .meta({
    description: 'Highlighted attribute value, including HTML tags.',
    examples: ['<em>George</em> <em>Clo</em>oney'],
  })

export type HighlightedValue = z.infer<typeof HighlightedValueSchema>

export const MatchLevelSchema = z
  .enum(['none', 'partial', 'full'])
  .meta({ description: 'Whether the whole query string matches or only a part.' })

export type MatchLevel = z.infer<typeof MatchLevelSchema>

export const HighlightResultOptionSchema = z
  .strictObject({
    value: HighlightedValueSchema,
    matchLevel: MatchLevelSchema,
    matchedWords: z
      .array(z.string())
      .meta({
        description: 'List of matched words from the search query.',
        examples: [['action']],
      }),
    fullyHighlighted: z
      .boolean()
      .meta({ description: 'Whether the entire attribute value is highlighted.' })
      .exactOptional(),
  })
  .meta({ description: 'Surround words that match the query with HTML tags for highlighting.' })

export type HighlightResultOption = z.infer<typeof HighlightResultOptionSchema>

type HighlightResultMapType = { [key: string]: z.infer<typeof HighlightResultSchema> }

export const HighlightResultMapSchema: z.ZodType<HighlightResultMapType> = z
  .record(
    z.string(),
    z.lazy(() => HighlightResultSchema),
  )
  .meta({ description: 'Surround words that match the query with HTML tags for highlighting.' })

export type HighlightResultMap = z.infer<typeof HighlightResultMapSchema>

type HighlightResultType =
  | z.infer<typeof HighlightResultOptionSchema>
  | z.infer<typeof HighlightResultMapSchema>
  | z.infer<typeof HighlightResultArraySchema>

export const HighlightResultSchema: z.ZodType<HighlightResultType> = z.xor([
  HighlightResultOptionSchema,
  z.lazy(() => HighlightResultMapSchema),
  z.lazy(() => HighlightResultArraySchema),
])

export type HighlightResult = z.infer<typeof HighlightResultSchema>

type HighlightResultArrayType = z.infer<typeof HighlightResultSchema>[]

export const HighlightResultArraySchema: z.ZodType<HighlightResultArrayType> = z
  .array(z.lazy(() => HighlightResultSchema))
  .meta({ description: 'Surround words that match the query with HTML tags for highlighting.' })

export type HighlightResultArray = z.infer<typeof HighlightResultArraySchema>

export const SnippetResultOptionSchema = z
  .strictObject({ value: HighlightedValueSchema, matchLevel: MatchLevelSchema })
  .meta({ description: 'Snippets that show the context around a matching search query.' })

export type SnippetResultOption = z.infer<typeof SnippetResultOptionSchema>

type SnippetResultMapType = { [key: string]: z.infer<typeof SnippetResultSchema> }

export const SnippetResultMapSchema: z.ZodType<SnippetResultMapType> = z
  .record(
    z.string(),
    z.lazy(() => SnippetResultSchema),
  )
  .meta({ description: 'Snippets that show the context around a matching search query.' })

export type SnippetResultMap = z.infer<typeof SnippetResultMapSchema>

type SnippetResultType =
  | z.infer<typeof SnippetResultOptionSchema>
  | z.infer<typeof SnippetResultMapSchema>
  | z.infer<typeof SnippetResultArraySchema>

export const SnippetResultSchema: z.ZodType<SnippetResultType> = z.xor([
  SnippetResultOptionSchema,
  z.lazy(() => SnippetResultMapSchema),
  z.lazy(() => SnippetResultArraySchema),
])

export type SnippetResult = z.infer<typeof SnippetResultSchema>

type SnippetResultArrayType = z.infer<typeof SnippetResultSchema>[]

export const SnippetResultArraySchema: z.ZodType<SnippetResultArrayType> = z
  .array(z.lazy(() => SnippetResultSchema))
  .meta({ description: 'Snippets that show the context around a matching search query.' })

export type SnippetResultArray = z.infer<typeof SnippetResultArraySchema>

export const MatchedGeoLocationSchema = z.object({
  lat: z.number().meta({ description: 'Latitude of the matched location.' }).exactOptional(),
  lng: z.number().meta({ description: 'Longitude of the matched location.' }).exactOptional(),
  distance: z
    .int()
    .meta({
      description: 'Distance between the matched location and the search location (in meters).',
    })
    .exactOptional(),
})

export type MatchedGeoLocation = z.infer<typeof MatchedGeoLocationSchema>

export const PersonalizationSchema = z.object({
  filtersScore: z.int().meta({ description: 'The score of the filters.' }).exactOptional(),
  rankingScore: z.int().meta({ description: 'The score of the ranking.' }).exactOptional(),
  score: z.int().meta({ description: 'The score of the event.' }).exactOptional(),
})

export type Personalization = z.infer<typeof PersonalizationSchema>

export const RankingInfoSchema = z
  .strictObject({
    filters: z
      .int()
      .min(0)
      .meta({ description: 'Whether a filter matched the query.' })
      .exactOptional(),
    firstMatchedWord: z
      .int()
      .min(0)
      .meta({
        description:
          'Position of the first matched word in the best matching attribute of the record.',
      }),
    geoDistance: z
      .int()
      .min(0)
      .meta({
        description:
          'Distance between the geo location in the search query and the best matching geo location in the record, divided by the geo precision (in meters).',
      }),
    geoPrecision: z
      .int()
      .min(1)
      .meta({ description: 'Precision used when computing the geo distance, in meters.' })
      .exactOptional(),
    matchedGeoLocation: MatchedGeoLocationSchema.exactOptional(),
    personalization: PersonalizationSchema.exactOptional(),
    nbExactWords: z.int().min(0).meta({ description: 'Number of exactly matched words.' }),
    nbTypos: z
      .int()
      .min(0)
      .meta({ description: 'Number of typos encountered when matching the record.' }),
    promoted: z
      .boolean()
      .meta({ description: 'Whether the record was promoted by a rule.' })
      .exactOptional(),
    proximityDistance: z
      .int()
      .min(0)
      .meta({
        description:
          'Number of words between multiple matches in the query plus 1. For single word queries, `proximityDistance` is 0.',
      })
      .exactOptional(),
    userScore: z
      .int()
      .meta({
        description:
          'Overall ranking of the record, expressed as a single integer. This attribute is internal.',
      }),
    words: z.int().min(1).meta({ description: 'Number of matched words.' }).exactOptional(),
    promotedByReRanking: z
      .boolean()
      .meta({ description: 'Whether the record is re-ranked.' })
      .exactOptional(),
  })
  .meta({ description: "Object with detailed information about the record's ranking." })

export type RankingInfo = z.infer<typeof RankingInfoSchema>

export const DistinctSeqIDSchema = z.int()

export type DistinctSeqID = z.infer<typeof DistinctSeqIDSchema>

export const HitSchema = z
  .looseObject({
    objectID: ObjectIDSchema,
    _highlightResult: HighlightResultMapSchema.exactOptional(),
    _snippetResult: SnippetResultMapSchema.exactOptional(),
    _rankingInfo: RankingInfoSchema.exactOptional(),
    _distinctSeqID: DistinctSeqIDSchema.exactOptional(),
  })
  .meta({
    description:
      'Search result.\n\nA hit is a record from your index, augmented with special attributes for highlighting, snippeting, and ranking.\n',
  })

export type Hit = z.infer<typeof HitSchema>

export const QueryCategorizationTypeSchema = z
  .enum(['narrow', 'broad', 'ambiguous', 'none'])
  .meta({ description: 'Classification of the query scope.' })

export type QueryCategorizationType = z.infer<typeof QueryCategorizationTypeSchema>

export const CategoryPredictionBinSchema = z
  .enum(['certain', 'very high', 'high', 'low', 'very low'])
  .meta({ description: 'Confidence level of the category prediction.' })

export type CategoryPredictionBin = z.infer<typeof CategoryPredictionBinSchema>

export const HierarchyPathEntrySchema = z.object({
  facetName: z
    .string()
    .meta({
      description: 'Facet attribute name at this hierarchy level, for example, `categories.lvl0`.',
    })
    .exactOptional(),
  facetValue: z
    .string()
    .meta({ description: 'Facet value at this level of the category hierarchy.' })
    .exactOptional(),
  depth: z
    .int()
    .meta({ description: 'Depth level in the category hierarchy, starting at 0.' })
    .exactOptional(),
})

export type HierarchyPathEntry = z.infer<typeof HierarchyPathEntrySchema>

export const CategoryPredictionSchema = z.object({
  bin: CategoryPredictionBinSchema.exactOptional(),
  hierarchyPath: z
    .array(HierarchyPathEntrySchema)
    .meta({ description: 'Ordered list of category levels from root to the predicted category.' })
    .exactOptional(),
})

export type CategoryPrediction = z.infer<typeof CategoryPredictionSchema>

export const AutoFilteringFilterEntrySchema = z.xor([z.string(), z.array(z.string())])

export type AutoFilteringFilterEntry = z.infer<typeof AutoFilteringFilterEntrySchema>

export const AutoFilteringResultSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether automatic filtering was applied to this query.' })
      .exactOptional(),
    maxDepth: z
      .int()
      .meta({ description: 'Maximum category hierarchy depth used for filtering.' })
      .exactOptional(),
    facetFilters: z
      .array(AutoFilteringFilterEntrySchema)
      .meta({ description: 'Facet filters automatically applied to the query.' })
      .exactOptional(),
    optionalFilters: z
      .array(AutoFilteringFilterEntrySchema)
      .meta({ description: 'Optional filters automatically applied to boost relevant categories.' })
      .exactOptional(),
  })
  .meta({ description: 'Result of automatic filtering applied by Query Categorization.' })

export type AutoFilteringResult = z.infer<typeof AutoFilteringResultSchema>

export const QueryCategorizationSchema = z
  .object({
    normalizedQuery: z
      .string()
      .meta({ description: 'Processed and normalized version of the original search query.' })
      .exactOptional(),
    count: z
      .int()
      .meta({
        description:
          'Number of times this normalized query was observed during the training window.',
      })
      .exactOptional(),
    type: QueryCategorizationTypeSchema.exactOptional(),
    categories: z
      .array(CategoryPredictionSchema)
      .meta({ description: 'List of category predictions with confidence levels.' })
      .exactOptional(),
    autofiltering: AutoFilteringResultSchema.exactOptional(),
  })
  .meta({
    description:
      'Query Categorization prediction returned by the AI model.\nThis field is empty when the model cannot categorize the query.\nSee [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/).\n',
  })

export type QueryCategorization = z.infer<typeof QueryCategorizationSchema>

export const ResponseExtensionsSchema = z
  .object({ queryCategorization: QueryCategorizationSchema.exactOptional() })
  .meta({
    description:
      'AI-generated metadata returned alongside search results.\nPresent when Algolia AI features such as [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) are enabled.\n',
  })

export type ResponseExtensions = z.infer<typeof ResponseExtensionsSchema>

export const SearchHitsSchema = z.looseObject({
  hits: z
    .array(HitSchema)
    .meta({
      description:
        'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
    }),
  query: QuerySchema.exactOptional(),
  params: z
    .string()
    .meta({
      description: 'URL-encoded string of all search parameters.',
      examples: ['query=a&hitsPerPage=20'],
    })
    .exactOptional(),
  extensions: ResponseExtensionsSchema.exactOptional(),
})

export type SearchHits = z.infer<typeof SearchHitsSchema>

export const SearchResponseSchema = z.intersection(
  z.intersection(BaseSearchResponseSchema, SearchPaginationSchema),
  SearchHitsSchema,
)

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const IndexNameSchema = z
  .string()
  .meta({ description: 'Index name (case-sensitive).', examples: ['products'] })

export type IndexName = z.infer<typeof IndexNameSchema>

export const SearchTypeDefaultSchema = z
  .literal('default')
  .default('default')
  .meta({
    description:
      '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
  })

export type SearchTypeDefault = z.infer<typeof SearchTypeDefaultSchema>

export const SearchExtensionsQueryCategorizationSchema = z
  .object({
    enableCategoriesRetrieval: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether to retrieve category predictions in the response `extensions.queryCategorization` field.',
      })
      .exactOptional(),
    enableAutoFiltering: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether to automatically apply category-based filters and boosts to search results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters for the [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) AI feature.',
  })

export type SearchExtensionsQueryCategorization = z.infer<
  typeof SearchExtensionsQueryCategorizationSchema
>

export const SearchExtensionsSchema = z
  .object({ queryCategorization: SearchExtensionsQueryCategorizationSchema.exactOptional() })
  .meta({
    description:
      'Additional parameters for Algolia AI features.\nUsed to enable [Query Categorization](https://www.algolia.com/doc/guides/algolia-ai/query-categorization/) and other AI-powered capabilities.\n',
  })

export type SearchExtensions = z.infer<typeof SearchExtensionsSchema>

export const SearchForHitsOptionsSchema = z.object({
  indexName: IndexNameSchema,
  type: SearchTypeDefaultSchema.exactOptional(),
  extensions: SearchExtensionsSchema.exactOptional(),
})

export type SearchForHitsOptions = z.infer<typeof SearchForHitsOptionsSchema>

export const SearchForHitsSchema = z.intersection(SearchParamsSchema, SearchForHitsOptionsSchema)

export type SearchForHits = z.infer<typeof SearchForHitsSchema>

export const FacetQuerySchema = z
  .string()
  .default('')
  .meta({ description: "Text to search inside the facet's values.", examples: ['george'] })

export type FacetQuery = z.infer<typeof FacetQuerySchema>

export const MaxFacetHitsSchema = z
  .int()
  .max(100)
  .default(10)
  .meta({
    description:
      'Maximum number of facet values to return when [searching for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).',
  })

export type MaxFacetHits = z.infer<typeof MaxFacetHitsSchema>

export const SearchTypeFacetSchema = z
  .literal('facet')
  .default('facet')
  .meta({
    description:
      '- `default`: perform a search query.\n- `facet` [searches for facet values](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#search-for-facet-values).\n',
  })

export type SearchTypeFacet = z.infer<typeof SearchTypeFacetSchema>

export const SearchForFacetsOptionsSchema = z.object({
  facet: z.string().meta({ description: 'Facet name.' }),
  indexName: IndexNameSchema,
  facetQuery: FacetQuerySchema.exactOptional(),
  maxFacetHits: MaxFacetHitsSchema.exactOptional(),
  type: SearchTypeFacetSchema,
})

export type SearchForFacetsOptions = z.infer<typeof SearchForFacetsOptionsSchema>

export const SearchForFacetsSchema = z.intersection(
  SearchParamsSchema,
  SearchForFacetsOptionsSchema,
)

export type SearchForFacets = z.infer<typeof SearchForFacetsSchema>

export const SearchQuerySchema = z.xor([SearchForHitsSchema, SearchForFacetsSchema])

export type SearchQuery = z.infer<typeof SearchQuerySchema>

export const SearchStrategySchema = z
  .enum(['none', 'stopIfEnoughMatches'])
  .meta({
    description:
      'Strategy for multiple search queries:\n\n- `none`. Run all queries.\n- `stopIfEnoughMatches`. Run the queries one by one, stopping as soon as a query matches at least the `hitsPerPage` number of results.\n',
  })

export type SearchStrategy = z.infer<typeof SearchStrategySchema>

export const SearchForFacetValuesResponseSchema = z.strictObject({
  facetHits: z
    .array(
      z.strictObject({
        value: z.string().meta({ description: 'Facet value.', examples: ['Mobile phone'] }),
        highlighted: HighlightedValueSchema,
        count: z
          .int()
          .meta({
            description:
              'Number of records with this facet value. [The count may be approximated](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).',
          }),
      }),
    )
    .meta({ description: 'Matching facet values.' }),
  exhaustiveFacetsCount: z
    .boolean()
    .meta({
      description:
        'Whether the facet count is exhaustive (true) or approximate (false).\nFor more information, see [Why are my facet and hit counts not accurate](https://support.algolia.com/hc/articles/4406975248145-Why-are-my-facet-and-hit-counts-not-accurate).\n',
    }),
  processingTimeMS: ProcessingTimeMSSchema.exactOptional(),
})

export type SearchForFacetValuesResponse = z.infer<typeof SearchForFacetValuesResponseSchema>

export const SearchResponsePartialSchema = z
  .intersection(
    z.intersection(BaseSearchResponseSchema, SearchPaginationSchema),
    z.looseObject({
      hits: z
        .array(HitSchema)
        .meta({
          description:
            'Search results (hits).\n\nHits are records from your index that match the search criteria, augmented with additional attributes, such as, for highlighting.\n',
        })
        .exactOptional(),
      query: QuerySchema.exactOptional(),
      params: z
        .string()
        .meta({
          description: 'URL-encoded string of all search parameters.',
          examples: ['query=a&hitsPerPage=20'],
        })
        .exactOptional(),
      extensions: ResponseExtensionsSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'Partial search response returned when the `responseFields` parameter excludes\nfields like `hits`. Contains all possible search response properties but\nnone are required, so it acts as an unconditional fallback during oneOf\ndeserialization.\n',
  })

export type SearchResponsePartial = z.infer<typeof SearchResponsePartialSchema>

export const SearchResultSchema = z.xor([
  SearchResponseSchema,
  SearchForFacetValuesResponseSchema,
  SearchResponsePartialSchema,
])

export type SearchResult = z.infer<typeof SearchResultSchema>

export const CursorSchema = z.strictObject({
  cursor: z
    .string()
    .meta({
      description:
        'Cursor to get the next page of the response.\n\nThe parameter must match the value returned in the response of a previous request.\nThe last page of the response does not return a `cursor` attribute.\n',
      examples: ['jMDY3M2MwM2QwMWUxMmQwYWI0ZTN'],
    })
    .exactOptional(),
})

export type Cursor = z.infer<typeof CursorSchema>

export const BrowseParamsObjectSchema = z.intersection(SearchParamsObjectSchema, CursorSchema)

export type BrowseParamsObject = z.infer<typeof BrowseParamsObjectSchema>

export const BrowseParamsSchema = z.xor([BrowseParamsObjectSchema, SearchParamsStringSchema])

export type BrowseParams = z.infer<typeof BrowseParamsSchema>

export const BrowsePaginationSchema = z.strictObject({
  page: PageSchema.exactOptional(),
  nbHits: NbHitsSchema.exactOptional(),
  nbPages: NbPagesSchema.exactOptional(),
  hitsPerPage: HitsPerPageSchema.exactOptional(),
})

export type BrowsePagination = z.infer<typeof BrowsePaginationSchema>

export const BrowseResponseSchema = z.intersection(
  z.intersection(
    z.intersection(BaseSearchResponseSchema, BrowsePaginationSchema),
    SearchHitsSchema,
  ),
  CursorSchema,
)

export type BrowseResponse = z.infer<typeof BrowseResponseSchema>

export const CreatedAtSchema = z
  .string()
  .meta({
    description: 'Date and time when the object was created, in RFC 3339 format.',
    examples: ['2023-07-04T12:49:15Z'],
  })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const TaskIDSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      "Unique identifier of a task.\n\nA successful API response means that a task was added to a queue.\nIt might not run immediately.\nYou can check the task's progress with the [`task` operation](https://www.algolia.com/doc/rest-api/search/get-task) and this task ID.\n",
    examples: [1514562690001],
  })

export type TaskID = z.infer<typeof TaskIDSchema>

export const DeletedAtSchema = z
  .string()
  .meta({
    description: 'Date and time when the object was deleted, in RFC 3339 format.',
    examples: ['2023-06-27T14:42:38.831Z'],
  })

export type DeletedAt = z.infer<typeof DeletedAtSchema>

export const UpdatedAtSchema = z
  .string()
  .meta({
    description: 'Date and time when the object was updated, in RFC 3339 format.',
    examples: ['2023-07-04T12:49:15Z'],
  })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const DeleteByParamsSchema = z.strictObject({
  facetFilters: FacetFiltersSchema.exactOptional(),
  filters: FiltersSchema.exactOptional(),
  numericFilters: NumericFiltersSchema.exactOptional(),
  tagFilters: TagFiltersSchema.exactOptional(),
  aroundLatLng: AroundLatLngSchema.exactOptional(),
  aroundRadius: AroundRadiusSchema.exactOptional(),
  insideBoundingBox: InsideBoundingBoxSchema.exactOptional(),
  insidePolygon: InsidePolygonSchema.exactOptional(),
})

export type DeleteByParams = z.infer<typeof DeleteByParamsSchema>

export const UpdatedAtResponseSchema = z
  .strictObject({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema })
  .meta({ description: 'Response, taskID, and update timestamp.' })

export type UpdatedAtResponse = z.infer<typeof UpdatedAtResponseSchema>

export const ActionSchema = z
  .enum([
    'addObject',
    'updateObject',
    'partialUpdateObject',
    'partialUpdateObjectNoCreate',
    'deleteObject',
    'delete',
    'clear',
  ])
  .meta({
    description:
      'Which indexing operation to perform:\n\n- `addObject`: adds records to an index.\n   Equivalent to the "Add a new record (with auto-generated object ID)" operation.\n- `updateObject`: adds or replaces records in an index.\n   Equivalent to the "Add or replace a record" operation.\n- `partialUpdateObject`: adds or updates attributes within records.\n   Equivalent to the "Add or update attributes" operation with the `createIfNoExists` parameter set to true.\n   (If a record with the specified `objectID` doesn\'t exist in the specified index, this action adds the record to the index).\n- `partialUpdateObjectNoCreate`: same as `partialUpdateObject`, but with `createIfNoExists` set to false.\n   (A record isn\'t added to the index if its `objectID` doesn\'t exist).\n- `deleteObject`: delete records from an index.\n  Equivalent to the "Delete a record" operation.\n- `delete`. Delete an index. Equivalent to the "Delete an index" operation.\n- `clear`: delete all records from an index. Equivalent to the "Delete all records from an index operation".\n',
  })

export type Action = z.infer<typeof ActionSchema>

export const BatchWriteParamsSchema = z
  .strictObject({
    requests: z.array(
      z.strictObject({
        action: ActionSchema,
        body: z
          .object({})
          .meta({
            description: 'Operation arguments (varies with specified `action`).',
            examples: [
              {
                name: 'Betty Jane McCamey',
                company: 'Vita Foods Inc.',
                email: 'betty@mccamey.com',
              },
            ],
          }),
      }),
    ),
  })
  .meta({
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
  })

export type BatchWriteParams = z.infer<typeof BatchWriteParamsSchema>

export const ObjectIDsSchema = z
  .array(z.string())
  .meta({ description: 'Unique record identifiers.', examples: [['record-1', 'record-2']] })

export type ObjectIDs = z.infer<typeof ObjectIDsSchema>

export const BatchResponseSchema = z.strictObject({
  taskID: TaskIDSchema,
  objectIDs: ObjectIDsSchema,
})

export type BatchResponse = z.infer<typeof BatchResponseSchema>

export const BaseIndexSettingsSchema = z.strictObject({
  attributesForFaceting: z
    .array(z.string())
    .default([])
    .meta({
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
    })
    .exactOptional(),
  replicas: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Creates [replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas).\n\nReplicas are copies of a primary index with the same records but different settings, synonyms, or rules.\nIf you want to offer a different ranking or sorting of your search results, you\'ll use replica indices.\nAll index operations on a primary index are automatically forwarded to its replicas.\nTo add a replica index, you must provide the complete set of replicas to this parameter.\nIf you omit a replica from this list, the replica turns into a regular, standalone index that will no longer be synced with the primary index.\n\n**Modifier**\n\n- `virtual("REPLICA")`.\n  Create a virtual replica,\n  Virtual replicas don\'t increase the number of records and are optimized for [Relevant sorting](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n',
      examples: [['virtual(prod_products_price_asc)', 'dev_products_replica']],
    })
    .exactOptional(),
  paginationLimitedTo: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().max(20000n))
    .default(1000n)
    .meta({
      description:
        "Maximum number of search results that can be obtained through pagination.\n\nHigher pagination limits might slow down your search.\nFor pagination limits above 1,000, the sorting of results beyond the 1,000th hit can't be guaranteed.\n",
      examples: [100],
    })
    .exactOptional(),
  unretrievableAttributes: z
    .array(z.string())
    .default([])
    .meta({
      description:
        "Attributes that can't be retrieved at query time.\n\nThis can be useful if you want to use an attribute for ranking or to [restrict access](https://www.algolia.com/doc/guides/security/api-keys/how-to/user-restricted-access-to-data),\nbut don't want to include it in the search results.\nAttribute names are case-sensitive.\n",
      examples: [['total_sales']],
    })
    .exactOptional(),
  disableTypoToleranceOnWords: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Creates a list of [words which require exact matches](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#turn-off-typo-tolerance-for-certain-words).\nThis also turns off [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) for the specified words.\n',
      examples: [['wheel', '1X2BCD']],
    })
    .exactOptional(),
  attributesToTransliterate: z
    .array(z.string())
    .meta({
      description:
        'Attributes, for which you want to support [Japanese transliteration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#japanese-transliteration-and-type-ahead).\n\nTransliteration supports searching in any of the Japanese writing systems.\nTo support transliteration, you must set the indexing language to Japanese.\nAttribute names are case-sensitive.\n',
      examples: [['name', 'description']],
    })
    .exactOptional(),
  camelCaseAttributes: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Attributes for which to split [camel case](https://wikipedia.org/wiki/Camel_case) words.\nAttribute names are case-sensitive.\n',
      examples: [['description']],
    })
    .exactOptional(),
  decompoundedAttributes: z
    .object({})
    .default({})
    .meta({
      description:
        'Searchable attributes to which Algolia should apply [word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/how-to/customize-segmentation) (decompounding).\nAttribute names are case-sensitive.\n\nCompound words are formed by combining two or more individual words,\nand are particularly prevalent in Germanic languages—for example, "firefighter".\nWith decompounding, the individual components are indexed separately.\n\nYou can specify different lists for different languages.\nDecompounding is supported for these languages:\nDutch (`nl`), German (`de`), Finnish (`fi`), Danish (`da`), Swedish (`sv`), and Norwegian (`no`).\nDecompounding doesn\'t work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won\'t be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n',
      examples: [{ de: ['name'] }],
    })
    .exactOptional(),
  indexLanguages: z
    .array(SupportedLanguageSchema)
    .default([])
    .meta({
      description:
        "Languages for language-specific processing steps, such as word detection and dictionary settings.\n\n**Always specify an indexing language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
      examples: [['ja']],
    })
    .exactOptional(),
  disablePrefixOnAttributes: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Searchable attributes for which you want to turn off [prefix matching](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/#adjust-prefix-search).\nAttribute names are case-sensitive.\n',
      examples: [['sku']],
    })
    .exactOptional(),
  allowCompressionOfIntegerArray: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether arrays with exclusively non-negative integers should be compressed for better performance.\nIf true, the compressed arrays may be reordered.\n',
    })
    .exactOptional(),
  numericAttributesForFiltering: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Numeric attributes that can be used as [numerical filters](https://www.algolia.com/doc/guides/managing-results/rules/detecting-intent/how-to/applying-a-custom-filter-for-a-specific-query/#numerical-filters).\nAttribute names are case-sensitive.\n\nBy default, all numeric attributes are available as numerical filters.\nFor faster indexing, reduce the number of numeric attributes.\n\nTo turn off filtering for all numeric attributes, specify an attribute that doesn\'t exist in your index, such as `NO_NUMERIC_FILTERING`.\n\n**Modifier**\n\n- `equalOnly("ATTRIBUTE")`.\n  Support only filtering based on equality comparisons `=` and `!=`.\n',
      examples: [['equalOnly(quantity)', 'popularity']],
    })
    .exactOptional(),
  separatorsToIndex: z
    .string()
    .default('')
    .meta({
      description:
        'Control which non-alphanumeric characters are indexed.\n\nBy default, Algolia ignores [non-alphanumeric characters](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes/#handling-non-alphanumeric-characters) like hyphen (`-`), plus (`+`), and parentheses (`(`,`)`).\nTo include such characters, define them with `separatorsToIndex`.\n\nSeparators are all non-letter characters except spaces and currency characters, such as $€£¥.\n\nWith `separatorsToIndex`, Algolia treats separator characters as separate words.\nFor example, in a search for "Disney+", Algolia considers "Disney" and "+" as two separate words.\n',
      examples: ['+#'],
    })
    .exactOptional(),
  searchableAttributes: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Attributes used for searching. Attribute names are case-sensitive.\n\nBy default, all attributes are searchable and the [Attribute](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#attribute) ranking criterion is turned off.\nWith a non-empty list, Algolia only returns results with matches in the selected attributes.\nIn addition, the Attribute ranking criterion is turned on: matches in attributes that are higher in the list of `searchableAttributes` rank first.\nTo make matches in two attributes rank equally, include them in a comma-separated string, such as `"title,alternate_title"`.\nAttributes with the same priority are always unordered.\n\nFor more information, see [Searchable attributes](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/setting-searchable-attributes).\n\n**Modifier**\n\n- `unordered("ATTRIBUTE")`.\n  Ignore the position of a match within the attribute.\n\nWithout a modifier, matches at the beginning of an attribute rank higher than matches at the end.\n',
      examples: [['title,alternative_title', 'author', 'unordered(text)', 'emails.personal']],
    })
    .exactOptional(),
  userData: UserDataSchema.exactOptional(),
  customNormalization: z
    .record(z.string(), z.record(z.string(), z.string()))
    .meta({
      description:
        "Characters and their normalized replacements.\nThis overrides Algolia's default [normalization](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization).\n",
      examples: [{ default: { ä: 'ae', ü: 'ue' } }],
    })
    .exactOptional(),
  attributeForDistinct: z
    .string()
    .meta({
      description:
        'Attribute that should be used to establish groups of results.\nAttribute names are case-sensitive.\n\nAll records with the same value for this attribute are considered a group.\nYou can combine `attributeForDistinct` with the `distinct` search parameter to control\nhow many items per group are included in the search results.\n\nIf you want to use the same attribute also for faceting, use the `afterDistinct` modifier of the `attributesForFaceting` setting.\nThis applies faceting _after_ deduplication, which will result in accurate facet counts.\n',
      examples: ['url'],
    })
    .exactOptional(),
  maxFacetHits: MaxFacetHitsSchema.exactOptional(),
  keepDiacriticsOnCharacters: z
    .string()
    .default('')
    .meta({
      description:
        'Characters for which diacritics should be preserved.\n\nBy default, Algolia removes diacritics from letters.\nFor example, `é` becomes `e`. If this causes issues in your search,\nyou can specify characters that should keep their diacritics.\n',
      examples: ['øé'],
    })
    .exactOptional(),
  customRanking: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Attributes to use as [custom ranking](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking).\nAttribute names are case-sensitive.\n\nThe custom ranking attributes decide which items are shown first if the other ranking criteria are equal.\n\nRecords with missing values for your selected custom ranking attributes are always sorted last.\nBoolean attributes are sorted based on their alphabetical order.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nIf you use two or more custom ranking attributes,\n[reduce the precision](https://www.algolia.com/doc/guides/managing-results/must-do/custom-ranking/how-to/controlling-custom-ranking-metrics-precision) of your first attributes,\nor the other attributes will never be applied.\n',
      examples: [['desc(popularity)', 'asc(price)']],
    })
    .exactOptional(),
})

export type BaseIndexSettings = z.infer<typeof BaseIndexSettingsSchema>

export const IndexSettingsSchema = z
  .intersection(BaseIndexSettingsSchema, IndexSettingsAsSearchParamsSchema)
  .meta({ description: 'Index settings.' })

export type IndexSettings = z.infer<typeof IndexSettingsSchema>

export const WithPrimarySchema = z.strictObject({
  primary: z
    .string()
    .meta({
      description: 'Replica indices only: the name of the primary index for this replica.\n',
    })
    .exactOptional(),
})

export type WithPrimary = z.infer<typeof WithPrimarySchema>

export const SettingsResponseSchema = z.intersection(IndexSettingsSchema, WithPrimarySchema)

export type SettingsResponse = z.infer<typeof SettingsResponseSchema>

export const SynonymTypeSchema = z
  .enum([
    'synonym',
    'onewaysynonym',
    'altcorrection1',
    'altcorrection2',
    'placeholder',
    'oneWaySynonym',
    'altCorrection1',
    'altCorrection2',
  ])
  .meta({ description: 'Synonym type.', examples: ['onewaysynonym'] })

export type SynonymType = z.infer<typeof SynonymTypeSchema>

export const SynonymHitSchema = z
  .strictObject({
    objectID: z
      .string()
      .meta({ description: 'Unique identifier of a synonym object.', examples: ['synonymID'] }),
    type: SynonymTypeSchema,
    synonyms: z
      .array(z.string())
      .meta({
        description: 'Words or phrases considered equivalent.',
        examples: [['vehicle', 'auto']],
      })
      .exactOptional(),
    input: z
      .string()
      .meta({
        description:
          'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
        examples: ['car'],
      })
      .exactOptional(),
    word: z
      .string()
      .meta({
        description:
          'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
        examples: ['car'],
      })
      .exactOptional(),
    corrections: z
      .array(z.string())
      .meta({ description: 'Words to be matched in records.', examples: [['vehicle', 'auto']] })
      .exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
        examples: ['<Street>'],
      })
      .exactOptional(),
    replacements: z
      .array(z.string())
      .meta({
        description:
          'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
        examples: [['street', 'st']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Synonym object.' })

export type SynonymHit = z.infer<typeof SynonymHitSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'Unique identifier of a synonym object.', examples: ['12'] })

export type Id = z.infer<typeof IdSchema>

export const SynonymHitsSchema = z
  .array(SynonymHitSchema)
  .meta({ description: 'Matching synonyms.' })

export type SynonymHits = z.infer<typeof SynonymHitsSchema>

export const SearchSynonymsResponseSchema = z.looseObject({
  hits: SynonymHitsSchema,
  nbHits: NbHitsSchema,
})

export type SearchSynonymsResponse = z.infer<typeof SearchSynonymsResponseSchema>

export const KeyStringSchema = z
  .string()
  .meta({ description: 'API key.', examples: ['13ad45b4d0a2f6ea65ecbddf6aa260f2'] })

export type KeyString = z.infer<typeof KeyStringSchema>

export const CreatedAtTimestampSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description: 'Timestamp when the object was created, in milliseconds since the Unix epoch.',
    examples: [1656345570000],
  })

export type CreatedAtTimestamp = z.infer<typeof CreatedAtTimestampSchema>

export const BaseGetApiKeyResponseSchema = z.strictObject({
  value: KeyStringSchema,
  createdAt: CreatedAtTimestampSchema,
})

export type BaseGetApiKeyResponse = z.infer<typeof BaseGetApiKeyResponseSchema>

export const AclSchema = z
  .enum([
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
  ])
  .meta({ description: 'Access control list permissions.' })

export type Acl = z.infer<typeof AclSchema>

export const ApiKeySchema = z
  .strictObject({
    acl: z
      .array(AclSchema)
      .default([])
      .meta({
        description:
          "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
        examples: [['search', 'addObject']],
      }),
    description: z
      .string()
      .default('')
      .meta({
        description: 'Description of an API key to help you identify this API key.',
        examples: ['Used for indexing by the CLI'],
      })
      .exactOptional(),
    indexes: z
      .array(z.string())
      .default([])
      .meta({
        description:
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        examples: [['dev_*', 'prod_en_products']],
      })
      .exactOptional(),
    maxHitsPerQuery: z
      .int()
      .default(0)
      .meta({
        description:
          'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
      })
      .exactOptional(),
    maxQueriesPerIPPerHour: z
      .int()
      .default(0)
      .meta({
        description:
          "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
      })
      .exactOptional(),
    queryParameters: z
      .string()
      .default('')
      .meta({
        description:
          'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
        examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
      })
      .exactOptional(),
    referers: z
      .array(z.string())
      .default([])
      .meta({
        description:
          'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
        examples: [['*algolia.com*']],
      })
      .exactOptional(),
    validity: z
      .int()
      .default(0)
      .meta({
        description:
          "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
        examples: [86400],
      })
      .exactOptional(),
  })
  .meta({ description: 'API key object.' })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const GetApiKeyResponseSchema = z.intersection(BaseGetApiKeyResponseSchema, ApiKeySchema)

export type GetApiKeyResponse = z.infer<typeof GetApiKeyResponseSchema>

export const AddApiKeyResponseSchema = z.strictObject({
  key: KeyStringSchema,
  createdAt: CreatedAtSchema,
})

export type AddApiKeyResponse = z.infer<typeof AddApiKeyResponseSchema>

export const RuleIDSchema = z.string().meta({ description: 'Unique identifier of a rule object.' })

export type RuleID = z.infer<typeof RuleIDSchema>

export const AnchoringSchema = z
  .enum(['is', 'startsWith', 'endsWith', 'contains'])
  .meta({
    description:
      'Which part of the search query the pattern should match:\n\n- `startsWith`. The pattern must match the beginning of the query.\n- `endsWith`. The pattern must match the end of the query.\n- `is`. The pattern must match the query exactly.\n- `contains`. The pattern must match anywhere in the query.\n\nEmpty queries are only allowed as patterns with `anchoring: is`.\n',
  })

export type Anchoring = z.infer<typeof AnchoringSchema>

export const ContextSchema = z
  .string()
  .regex(/[A-Za-z0-9_-]+/)
  .meta({
    description:
      'An additional restriction that only triggers the rule, when the search has the same value as `ruleContexts` parameter.\nFor example, if `context: mobile`, the rule is only triggered when the search request has a matching `ruleContexts: mobile`.\nA rule context must only contain alphanumeric characters.\n',
    examples: ['mobile'],
  })

export type Context = z.infer<typeof ContextSchema>

export const ConditionSchema = z.strictObject({
  pattern: z
    .string()
    .meta({
      description:
        'Query pattern that triggers the rule.\n\nYou can use either a literal string, or a special pattern `{facet:ATTRIBUTE}`, where `ATTRIBUTE` is a facet name.\nThe rule is triggered if the query matches the literal string or a value of the specified facet.\nFor example, with `pattern: {facet:genre}`, the rule is triggered when users search for a genre, such as "comedy".\n',
      examples: ['{facet:genre}'],
    })
    .exactOptional(),
  anchoring: AnchoringSchema.exactOptional(),
  alternatives: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the pattern should match plurals, synonyms, and typos.' })
    .exactOptional(),
  context: ContextSchema.exactOptional(),
  filters: z
    .string()
    .meta({
      description:
        "Filters that trigger the rule.\n\nYou can add filters using the syntax `facet:value` so that the rule is triggered, when the specific filter is selected.\nYou can use `filters` on its own or combine it with the `pattern` parameter.\nYou can't combine multiple filters with `OR` and you can't use numeric filters.\n",
      examples: ['genre:comedy'],
    })
    .exactOptional(),
})

export type Condition = z.infer<typeof ConditionSchema>

export const EditTypeSchema = z.enum(['remove', 'replace']).meta({ description: 'Type of edit.' })

export type EditType = z.infer<typeof EditTypeSchema>

export const EditSchema = z.strictObject({
  type: EditTypeSchema.exactOptional(),
  delete: z
    .string()
    .meta({ description: 'Text or patterns to remove from the query string.' })
    .exactOptional(),
  insert: z
    .string()
    .meta({ description: 'Text to be added in place of the deleted text inside the query string.' })
    .exactOptional(),
})

export type Edit = z.infer<typeof EditSchema>

export const ConsequenceQueryObjectSchema = z.strictObject({
  remove: z
    .array(z.string())
    .meta({ description: 'Words to remove from the search query.' })
    .exactOptional(),
  edits: z
    .array(EditSchema)
    .meta({ description: 'Changes to make to the search query.' })
    .exactOptional(),
})

export type ConsequenceQueryObject = z.infer<typeof ConsequenceQueryObjectSchema>

export const ConsequenceQuerySchema = z
  .xor([ConsequenceQueryObjectSchema, z.string()])
  .meta({
    description:
      'Replace or edit the search query.\n\nIf `consequenceQuery` is a string, the entire search query is replaced with that string.\nIf `consequenceQuery` is an object, it describes incremental edits made to the query.\n',
  })

export type ConsequenceQuery = z.infer<typeof ConsequenceQuerySchema>

export const AutomaticFacetFilterSchema = z
  .strictObject({
    facet: z
      .string()
      .meta({
        description:
          'Facet name to be applied as filter.\nThe name must match placeholders in the `pattern` parameter.\nFor example, with `pattern: {facet:genre}`, `automaticFacetFilters` must be `genre`.\n',
      }),
    score: z
      .int()
      .default(1)
      .meta({ description: 'Filter scores to give different weights to individual filters.' })
      .exactOptional(),
    disjunctive: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the filter is disjunctive or conjunctive.\n\nIf true the filter has multiple matches, multiple occurrences are combined with the logical `OR` operation.\nIf false, multiple occurrences are combined with the logical `AND` operation.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Filter or optional filter to be applied to the search.' })

export type AutomaticFacetFilter = z.infer<typeof AutomaticFacetFilterSchema>

export const AutomaticFacetFiltersSchema = z
  .xor([z.array(AutomaticFacetFilterSchema), z.array(z.string())])
  .meta({
    description:
      'Filter to be applied to the search.\n\nYou can use this to respond to search queries that match a facet value.\nFor example, if users search for "comedy", which matches a facet value of the "genre" facet,\nyou can filter the results to show the top-ranked comedy movies.\n',
  })

export type AutomaticFacetFilters = z.infer<typeof AutomaticFacetFiltersSchema>

export const ParamsSchema = z
  .strictObject({
    query: ConsequenceQuerySchema.exactOptional(),
    automaticFacetFilters: AutomaticFacetFiltersSchema.exactOptional(),
    automaticOptionalFacetFilters: AutomaticFacetFiltersSchema.exactOptional(),
    renderingContent: RenderingContentSchema.exactOptional(),
  })
  .meta({
    description:
      'Parameters to apply to this search.\n\nYou can use all search parameters, plus special `automaticFacetFilters`, `automaticOptionalFacetFilters`, and `query`.\n',
  })

export type Params = z.infer<typeof ParamsSchema>

export const ConsequenceParamsSchema = z.intersection(
  z.intersection(
    z.intersection(BaseSearchParamsWithoutQuerySchema, IndexSettingsAsSearchParamsSchema),
    ParamsSchema,
  ),
  SearchParamsAllowReRankingSchema,
)

export type ConsequenceParams = z.infer<typeof ConsequenceParamsSchema>

export const PromotePositionSchema = z
  .int()
  .meta({
    description: 'Position in the search results where you want to show the promoted records.',
    examples: [0],
  })

export type PromotePosition = z.infer<typeof PromotePositionSchema>

export const PromoteObjectIDsSchema = z
  .strictObject({
    objectIDs: z
      .array(ObjectIDSchema)
      .max(100)
      .meta({
        description:
          'Object IDs of the records you want to promote.\n\nThe records are placed as a group at the `position`.\nFor example, if you want to promote four records to position `0`,\nthey will be the first four search results.\n',
      }),
    position: PromotePositionSchema,
  })
  .meta({ description: 'Records to promote.' })

export type PromoteObjectIDs = z.infer<typeof PromoteObjectIDsSchema>

export const PromoteObjectIDSchema = z
  .strictObject({ objectID: ObjectIDSchema, position: PromotePositionSchema })
  .meta({ description: 'Record to promote.' })

export type PromoteObjectID = z.infer<typeof PromoteObjectIDSchema>

export const PromoteSchema = z.xor([PromoteObjectIDsSchema, PromoteObjectIDSchema])

export type Promote = z.infer<typeof PromoteSchema>

export const ConsequenceSchema = z
  .strictObject({
    params: ConsequenceParamsSchema.exactOptional(),
    promote: z
      .array(PromoteSchema)
      .max(300)
      .meta({
        description:
          'Records you want to pin to a specific position in the search results.\n\nYou can promote up to 300 records, either individually, or as groups of up to 100 records each.\n',
      })
      .exactOptional(),
    filterPromotes: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines whether promoted records must also match active filters for the consequence to apply.\n\nThis ensures user-applied filters take priority and irrelevant matches aren\'t shown.\nFor example, if you promote a record with `color: red` but the user filters for `color: blue`,\nthe "red" record won\'t be shown.\n\n> In the Algolia dashboard, when you use the **Pin an item** consequence, `filterPromotes` appears as the checkbox: **Pinned items must match active filters to be displayed.** For examples, see [Promote results with rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits/#promote-results-matching-active-filters).\n',
      })
      .exactOptional(),
    hide: z
      .array(
        z
          .strictObject({ objectID: ObjectIDSchema })
          .meta({ description: 'Object ID of the record to hide.' }),
      )
      .max(50)
      .meta({ description: 'Records you want to hide from the search results.' })
      .exactOptional(),
    redirect: z
      .strictObject({
        indexName: z
          .string()
          .meta({ description: 'Name of the virtual replica index to redirect searches to.' }),
      })
      .meta({
        description:
          'Redirect to a virtual replica index.\n\nThis consequence is only valid for rules with `scope: redirect`.\n',
      })
      .exactOptional(),
    userData: z
      .object({})
      .meta({
        description:
          "A JSON object with custom data that will be appended to the `userData` array in the response.\nThis object isn't interpreted by the API and is limited to 1&nbsp;kB of minified JSON.\n",
        examples: [{ settingID: 'f2a7b51e3503acc6a39b3784ffb84300', pluginVersion: '1.6.0' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Effect of the rule.\n\nFor more information, see [Consequences](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#consequences).\n',
  })

export type Consequence = z.infer<typeof ConsequenceSchema>

export const TimeRangeSchema = z.strictObject({
  from: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Timestamp when the rule should start to be active, measured in seconds since the Unix epoch.',
    })
    .exactOptional(),
  until: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Timestamp when the rule should stop to be active, measured in seconds since the Unix epoch.',
    })
    .exactOptional(),
})

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const RuleSchema = z
  .strictObject({
    objectID: RuleIDSchema,
    conditions: z
      .array(ConditionSchema)
      .min(0)
      .max(25)
      .meta({
        description:
          "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
      })
      .exactOptional(),
    consequence: ConsequenceSchema,
    description: z
      .string()
      .meta({
        description:
          "Description of the rule's purpose to help you distinguish between different rules.",
        examples: ['Display a promotional banner'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether the rule is active.' })
      .exactOptional(),
    validity: z
      .array(TimeRangeSchema)
      .meta({ description: 'Time periods when the rule is active.' })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    scope: z.string().exactOptional(),
    condition: ConditionSchema.meta({
      description:
        'Legacy field for a single condition. This field is maintained for backward compatibility \nwith older rules but should not be used in new implementations.\n',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({ description: 'Rule object.' })

export type Rule = z.infer<typeof RuleSchema>

export const ParametersQuerySchema = z
  .string()
  .default('')
  .meta({ description: 'Search query for rules.' })

export type ParametersQuery = z.infer<typeof ParametersQuerySchema>

export const ParametersPageSchema = z
  .int()
  .min(0)
  .meta({
    description:
      'Requested page of the API response.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
  })

export type ParametersPage = z.infer<typeof ParametersPageSchema>

export const ParametersHitsPerPageSchema = z
  .int()
  .min(1)
  .max(1000)
  .default(20)
  .meta({
    description:
      'Maximum number of hits per page.\n\nAlgolia uses `page` and `hitsPerPage` to control how search results are displayed ([paginated](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/pagination/js)).\n\n- `hitsPerPage`: sets the number of search results (_hits_) displayed per page.\n- `page`: specifies the page number of the search results you want to retrieve. Page numbering starts at 0, so the first page is `page=0`, the second is `page=1`, and so on.\n\nFor example, to display 10 results per page starting from the third page, set `hitsPerPage` to 10 and `page` to 2.\n',
  })

export type ParametersHitsPerPage = z.infer<typeof ParametersHitsPerPageSchema>

export const DictionaryTypeSchema = z.enum(['plurals', 'stopwords', 'compounds'])

export type DictionaryType = z.infer<typeof DictionaryTypeSchema>

export const DictionaryActionSchema = z
  .enum(['addEntry', 'deleteEntry'])
  .meta({ description: 'Actions to perform.' })

export type DictionaryAction = z.infer<typeof DictionaryActionSchema>

export const DictionaryEntryStateSchema = z
  .enum(['enabled', 'disabled'])
  .default('enabled')
  .meta({ description: 'Whether a dictionary entry is active.' })

export type DictionaryEntryState = z.infer<typeof DictionaryEntryStateSchema>

export const DictionaryEntryTypeSchema = z
  .enum(['custom', 'standard'])
  .meta({
    description:
      'Whether a dictionary entry is provided by Algolia (standard), or has been added by you (custom).',
  })

export type DictionaryEntryType = z.infer<typeof DictionaryEntryTypeSchema>

export const DictionaryEntrySchema = z
  .looseObject({
    objectID: z
      .string()
      .meta({
        description: 'Unique identifier for the dictionary entry.',
        examples: ['828afd405e1f4fe950b6b98c2c43c032'],
      }),
    language: SupportedLanguageSchema.exactOptional(),
    word: z
      .string()
      .meta({
        description: 'Matching dictionary word for `stopwords` and `compounds` dictionaries.',
        examples: ['the'],
      })
      .exactOptional(),
    words: z
      .array(z.string())
      .meta({
        description: 'Matching words in the `plurals` dictionary including declensions.',
        examples: [['cheval', 'cheveaux']],
      })
      .exactOptional(),
    decomposition: z
      .array(z.string())
      .meta({
        description: 'Invividual components of a compound word in the `compounds` dictionary.',
        examples: [['kopf', 'schmerz', 'tablette']],
      })
      .exactOptional(),
    state: DictionaryEntryStateSchema.exactOptional(),
    type: DictionaryEntryTypeSchema.exactOptional(),
  })
  .meta({ description: 'Dictionary entry.' })

export type DictionaryEntry = z.infer<typeof DictionaryEntrySchema>

export const SearchDictionaryEntriesResponseSchema = z.strictObject({
  hits: z
    .array(DictionaryEntrySchema)
    .meta({ description: 'Dictionary entries matching the search criteria.' }),
  page: ParametersPageSchema,
  nbHits: NbHitsSchema,
  nbPages: NbPagesSchema,
})

export type SearchDictionaryEntriesResponse = z.infer<typeof SearchDictionaryEntriesResponseSchema>

export const StandardEntrySchema = z.xor([
  z
    .record(z.string(), z.boolean())
    .meta({
      description: 'Key-value pair of a language ISO code and a boolean value.',
      examples: [{ fr: false }],
    }),
  z.null(),
])

export type StandardEntry = z.infer<typeof StandardEntrySchema>

export const StandardEntriesSchema = z
  .strictObject({
    plurals: StandardEntrySchema.meta({
      description:
        'Not supported. The API rejects this property with HTTP 400.\nYou cannot turn off the built-in plurals dictionary.\n',
      deprecated: true,
    }).exactOptional(),
    stopwords: StandardEntrySchema.exactOptional(),
    compounds: StandardEntrySchema.meta({
      description:
        'Not supported. The API rejects this property with HTTP 400.\nYou cannot turn off the built-in compounds dictionary.\n',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'Turn off the built-in Algolia stop words for specific languages.\nOnly `stopwords` is supported.\nThe keys of the `stopwords` object are [language ISO codes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages) of languages with a built-in stop-word dictionary.\n',
  })

export type StandardEntries = z.infer<typeof StandardEntriesSchema>

export const DictionaryLanguageSchema = z.xor([
  z
    .strictObject({
      nbCustomEntries: z
        .int()
        .meta({ description: 'Number of custom dictionary entries.' })
        .exactOptional(),
    })
    .meta({
      description:
        "Dictionary type. If `null`, this dictionary type isn't supported for the language.",
    }),
  z.null(),
])

export type DictionaryLanguage = z.infer<typeof DictionaryLanguageSchema>

export const LanguagesSchema = z
  .strictObject({
    plurals: DictionaryLanguageSchema,
    stopwords: DictionaryLanguageSchema,
    compounds: DictionaryLanguageSchema,
  })
  .meta({ description: 'Dictionary language.' })

export type Languages = z.infer<typeof LanguagesSchema>

export const UserIDSchema = z
  .string()
  .regex(/^[a-zA-Z0-9 \-*.]+$/)
  .meta({
    description: 'Unique identifier of the user who makes the search request.',
    examples: ['user1'],
  })

export type UserID = z.infer<typeof UserIDSchema>

export const UserIdSchema = z
  .object({
    userID: UserIDSchema,
    clusterName: z
      .string()
      .meta({ description: 'Cluster to which the user is assigned.', examples: ['c1-test'] }),
    nbRecords: z
      .int()
      .meta({ description: 'Number of records belonging to the user.', examples: [42] }),
    dataSize: z.int().meta({ description: 'Data size used by the user.', examples: [0] }),
  })
  .meta({ description: 'Unique user ID.' })

export type UserId = z.infer<typeof UserIdSchema>

export const ClusterNameSchema = z
  .string()
  .meta({ description: 'Cluster name.', examples: ['c11-test'] })

export type ClusterName = z.infer<typeof ClusterNameSchema>

export const NbRecordsSchema = z
  .int()
  .meta({ description: 'Number of records in the cluster.', examples: [3] })

export type NbRecords = z.infer<typeof NbRecordsSchema>

export const DataSizeSchema = z
  .int()
  .meta({
    description: 'Data size taken by all the users assigned to the cluster.',
    examples: [481],
  })

export type DataSize = z.infer<typeof DataSizeSchema>

export const SourceSchema = z
  .object({
    source: z
      .string()
      .meta({ description: 'IP address range of the source.', examples: ['10.0.0.1/32'] }),
    description: z
      .string()
      .meta({ description: 'Source description.', examples: ['Server subnet'] })
      .exactOptional(),
  })
  .meta({ description: 'Source.' })

export type Source = z.infer<typeof SourceSchema>

export const SourcesSchema = z.array(SourceSchema).meta({ description: 'Sources.' })

export type Sources = z.infer<typeof SourcesSchema>

export const LogTypeSchema = z.enum(['all', 'query', 'build', 'error']).default('all')

export type LogType = z.infer<typeof LogTypeSchema>

export const TaskStatusSchema = z
  .enum(['published', 'notPublished'])
  .meta({
    description: 'Task status, `published` if the task is completed, `notPublished` otherwise.',
  })

export type TaskStatus = z.infer<typeof TaskStatusSchema>

export const GetTaskResponseSchema = z.strictObject({
  status: TaskStatusSchema,
  pendingTask: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Indicates whether the index has pending tasks. This value is deprecated and always `false`. Don't use it.",
      deprecated: true,
    })
    .exactOptional(),
})

export type GetTaskResponse = z.infer<typeof GetTaskResponseSchema>

export const OperationTypeSchema = z
  .enum(['move', 'copy'])
  .meta({ description: 'Operation to perform on the index.', examples: ['copy'] })

export type OperationType = z.infer<typeof OperationTypeSchema>

export const ScopeTypeSchema = z.enum(['settings', 'synonyms', 'rules'])

export type ScopeType = z.infer<typeof ScopeTypeSchema>

export const FetchedIndexAbTestTargetSchema = z
  .object({
    indexName: z
      .string()
      .meta({
        description: 'Index name to match. Use `*` to target the entire application.',
        examples: ['movies'],
      }),
  })
  .meta({ description: 'A/B test target criteria. Only present for v2 and later tests.' })

export type FetchedIndexAbTestTarget = z.infer<typeof FetchedIndexAbTestTargetSchema>

export const FetchedIndexAbTestVariantSchema = z
  .object({
    indexName: z
      .string()
      .meta({
        description:
          'Index name of the variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
        examples: ['movies'],
      })
      .exactOptional(),
    percentage: z
      .int()
      .meta({
        description: 'Percentage of search traffic routed to this variant.',
        examples: [50],
      }),
    customSearchParameters: z
      .string()
      .meta({
        description:
          'URL-encoded custom search parameters applied to this variant. Only present for v0/v1 tests; in v2 this moves into `payload`.',
      })
      .exactOptional(),
    payload: z
      .any()
      .meta({
        description:
          "Type-specific configuration. Only present for v2 and later tests. Shape depends on the parent A/B test's `type`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A/B test variant for an index.' })

export type FetchedIndexAbTestVariant = z.infer<typeof FetchedIndexAbTestVariantSchema>

export const FetchedIndexAbTestSchema = z
  .object({
    id: z.int().meta({ description: 'A/B test ID.', examples: [12345] }),
    version: z
      .int()
      .meta({
        description: 'A/B test schema version. Only present for v2 and later tests.',
        examples: [2],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A/B test type. Only present for v2 and later tests. Currently always `index-configuration`.',
        examples: ['index-configuration'],
      })
      .exactOptional(),
    target: FetchedIndexAbTestTargetSchema.exactOptional(),
    variants: z.array(FetchedIndexAbTestVariantSchema).meta({ description: 'A/B test variants.' }),
  })
  .meta({
    description: 'A/B test metadata. Only present if the index is part of an active A/B test.',
  })

export type FetchedIndexAbTest = z.infer<typeof FetchedIndexAbTestSchema>

export const FetchedIndexSchema = z.strictObject({
  name: z.string().meta({ description: 'Index name.', examples: ['movies'] }),
  createdAt: z
    .string()
    .meta({
      description: 'Index creation date. An empty string means that the index has no records.',
      examples: ['2022-09-19T16:36:44.471Z'],
    }),
  updatedAt: UpdatedAtSchema,
  entries: z
    .int()
    .meta({ description: 'Number of records contained in the index.', examples: [100] }),
  dataSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of bytes of the index in minified format.', examples: [48450] }),
  fileSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of bytes of the index binary file.', examples: [112927] }),
  lastBuildTimeS: z.int().meta({ description: 'Last build time.', examples: [3] }),
  numberOfPendingTasks: z
    .int()
    .default(0)
    .meta({
      description:
        'Number of pending indexing operations. This value is deprecated and should not be used.',
    }),
  pendingTask: z
    .boolean()
    .default(false)
    .meta({
      description:
        'A boolean which says whether the index has pending tasks. This value is deprecated and should not be used.',
    }),
  primary: z
    .string()
    .meta({
      description:
        'Only present if the index is a replica. Contains the name of the related primary index.',
      examples: ['T02'],
    })
    .exactOptional(),
  replicas: z
    .array(z.string())
    .meta({
      description:
        'Only present if the index is a primary index with replicas. Contains the names of all linked replicas.',
      examples: [['T02_push', 'T2replica']],
    })
    .exactOptional(),
  virtual: z
    .boolean()
    .meta({
      description:
        'Only present if the index is a [virtual replica](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-an-index-alphabetically/#virtual-replicas).',
    })
    .exactOptional(),
  abTest: FetchedIndexAbTestSchema.exactOptional(),
  sourceABTest: z
    .string()
    .meta({
      description:
        'Name of the index that owns the A/B test configuration. Only present when this index participates in an A/B test configured on another index.',
      examples: ['movies_dev_a'],
    })
    .exactOptional(),
})

export type FetchedIndex = z.infer<typeof FetchedIndexSchema>

export const ListIndicesResponseSchema = z.strictObject({
  items: z
    .array(FetchedIndexSchema)
    .meta({ description: 'All indices in your Algolia application.' }),
  nbPages: z
    .int()
    .meta({ description: 'Number of pages.', examples: [100] })
    .exactOptional(),
})

export type ListIndicesResponse = z.infer<typeof ListIndicesResponseSchema>

export const ApiKeyOperationSchema = z.enum(['add', 'delete', 'update'])

export type ApiKeyOperation = z.infer<typeof ApiKeyOperationSchema>

export const SecuredApiKeyRestrictionsSchema = z.strictObject({
  searchParams: SearchParamsObjectSchema.exactOptional(),
  filters: z
    .string()
    .meta({
      description:
        'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
    })
    .exactOptional(),
  validUntil: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
    })
    .exactOptional(),
  restrictIndices: z
    .array(z.string())
    .meta({
      description:
        'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
    })
    .exactOptional(),
  restrictSources: z
    .string()
    .meta({
      description:
        'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
      examples: ['192.168.1.0/24'],
    })
    .exactOptional(),
  userToken: z
    .string()
    .meta({
      description:
        'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
    })
    .exactOptional(),
})

export type SecuredApiKeyRestrictions = z.infer<typeof SecuredApiKeyRestrictionsSchema>

export const ReplaceAllObjectsResponseSchema = z.strictObject({
  copyOperationResponse: UpdatedAtResponseSchema.meta({
    description: 'The response of the `operationIndex` request for the `copy` operation.',
  }),
  batchResponses: z
    .array(BatchResponseSchema)
    .meta({ description: 'The response of the `batch` request(s).' }),
  moveOperationResponse: UpdatedAtResponseSchema.meta({
    description: 'The response of the `operationIndex` request for the `move` operation.',
  }),
})

export type ReplaceAllObjectsResponse = z.infer<typeof ReplaceAllObjectsResponseSchema>

export const RunIDSchema = z
  .string()
  .meta({
    description: 'Universally unique identifier (UUID) of a task run.',
    examples: ['6c02aeb1-775e-418e-870b-1faccd4b2c0f'],
  })

export type RunID = z.infer<typeof RunIDSchema>

export const EventIDSchema = z
  .string()
  .meta({
    description: 'Universally unique identifier (UUID) of an event.',
    examples: ['6c02aeb1-775e-418e-870b-1faccd4b2c0f'],
  })

export type EventID = z.infer<typeof EventIDSchema>

export const EventStatusSchema = z.xor([
  z.enum(['created', 'started', 'retried', 'failed', 'succeeded', 'critical']),
  z.null(),
])

export type EventStatus = z.infer<typeof EventStatusSchema>

export const EventTypeSchema = z.enum(['fetch', 'record', 'log', 'transform'])

export type EventType = z.infer<typeof EventTypeSchema>

export const PublishedAtSchema = z
  .string()
  .meta({ description: 'Date and time when the resource was published, in RFC 3339 format.' })

export type PublishedAt = z.infer<typeof PublishedAtSchema>

export const EventSchema = z
  .strictObject({
    eventID: EventIDSchema,
    runID: RunIDSchema,
    status: EventStatusSchema,
    type: EventTypeSchema,
    batchSize: z
      .int()
      .min(0)
      .multipleOf(1)
      .meta({ description: 'The extracted record batch size.', examples: [10] }),
    data: z.xor([z.any(), z.null()]).exactOptional(),
    publishedAt: PublishedAtSchema,
  })
  .meta({ description: 'An event describe a step of the task execution flow.' })

export type Event = z.infer<typeof EventSchema>

export const CreatedAt2Schema = z
  .string()
  .meta({ description: 'Date and time when the resource was created, in RFC 3339 format.' })

export type CreatedAt2 = z.infer<typeof CreatedAt2Schema>

export const WatchResponseSchema = z.strictObject({
  runID: RunIDSchema,
  eventID: EventIDSchema.exactOptional(),
  data: z
    .array(z.object({}))
    .meta({
      description:
        'This field is always null when used with the Push endpoint.\nWhen used for a source discover or source validate run, it will include the sampled data of the source.\n',
    })
    .exactOptional(),
  events: z
    .array(EventSchema)
    .meta({ description: 'in case of error, observability events will be added to the response.' })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description:
        'a message describing the outcome of the operation that has been ran (push, discover or validate) run.',
    })
    .exactOptional(),
  createdAt: CreatedAt2Schema.exactOptional(),
})

export type WatchResponse = z.infer<typeof WatchResponseSchema>

export const ReplaceAllObjectsWithTransformationResponseSchema = z.strictObject({
  copyOperationResponse: UpdatedAtResponseSchema.meta({
    description: 'The response of the `operationIndex` request for the `copy` operation.',
  }),
  watchResponses: z
    .array(WatchResponseSchema)
    .meta({ description: 'The response of the `push` request(s).' }),
  moveOperationResponse: UpdatedAtResponseSchema.meta({
    description: 'The response of the `operationIndex` request for the `move` operation.',
  }),
})

export type ReplaceAllObjectsWithTransformationResponse = z.infer<
  typeof ReplaceAllObjectsWithTransformationResponseSchema
>

export const PathInPathParamsSchema = z.string().meta({ examples: ['/keys'] })
export const ParametersParamsSchema = z.any()
export const IndexNameParamsSchema = z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] })
export const ObjectIDParamsSchema = ObjectIDSchema
export const GetVersionParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(1)
export const ForwardToReplicasParamsSchema = z.stringbool()
export const ParametersObjectIDParamsSchema = z.string().meta({ examples: ['synonymID'] })
export const ReplaceExistingSynonymsParamsSchema = z.stringbool()
export const KeyStringParamsSchema = z.string().meta({ examples: ['ALGOLIA_API_KEY'] })
export const ObjectIDRuleParamsSchema = RuleIDSchema
export const ClearExistingRulesParamsSchema = z.stringbool()
export const DictionaryNameParamsSchema = DictionaryTypeSchema
export const PageParamsSchema = z.preprocess(
  (val) => (val === 'null' ? null : val),
  z
    .union([
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      z.preprocess((val) => (val === 'null' ? null : val), z.null()),
    ])
    .default(null)
    .nullable(),
)
export const HitsPerPageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(100)
export const UserIDInHeaderParamsSchema = UserIDSchema
export const UserIDInPathParamsSchema = UserIDSchema

export const CorrelationIDHeaderSchema = z.string()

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
      schema: z
        .strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema })
        .meta({ description: 'Response, taskID, and deletion timestamp.' }),
    },
  },
}
export const UpdatedAtWithObjectIdResponse = {
  description: 'OK',
  headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
  content: {
    'application/json': {
      schema: z
        .strictObject({
          taskID: TaskIDSchema.exactOptional(),
          updatedAt: UpdatedAtSchema.exactOptional(),
          objectID: ObjectIDSchema.exactOptional(),
        })
        .meta({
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
      schema: z
        .strictObject({ createdAt: CreatedAtSchema })
        .meta({ description: 'Response and creation timestamp.' }),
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
  param: z.object({ path: z.string().meta({ examples: ['/keys'] }) }),
  query: z.object({ parameters: z.any().exactOptional() }),
  response: z.object({}),
})

export const putPathHandler = defineHandler({
  param: z.object({ path: z.string().meta({ examples: ['/keys'] }) }),
  query: z.object({ parameters: z.any().exactOptional() }),
  json: z.object({}),
  response: z.object({}),
})

export const postPathHandler = defineHandler({
  param: z.object({ path: z.string().meta({ examples: ['/keys'] }) }),
  query: z.object({ parameters: z.any().exactOptional() }),
  json: z.object({}),
  response: z.object({}),
})

export const deletePathHandler = defineHandler({
  param: z.object({ path: z.string().meta({ examples: ['/keys'] }) }),
  query: z.object({ parameters: z.any().exactOptional() }),
  response: z.object({}),
})

export const post1IndexesIndexNameQueryHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  json: SearchParamsSchema,
  response: SearchResponseSchema,
})

export const post1IndexesQueriesHandler = defineHandler({
  json: z.strictObject({
    requests: z.array(SearchQuerySchema),
    strategy: SearchStrategySchema.exactOptional(),
  }),
  response: z.strictObject({ results: z.array(SearchResultSchema) }),
})

export const post1IndexesIndexNameFacetsFacetNameQueryHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    facetName: z.string(),
  }),
  json: z.strictObject({
    params: ParamsAsStringSchema.exactOptional(),
    facetQuery: FacetQuerySchema.exactOptional(),
    maxFacetHits: MaxFacetHitsSchema.exactOptional(),
  }),
  response: SearchForFacetValuesResponseSchema,
})

export const post1IndexesIndexNameBrowseHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  json: BrowseParamsSchema,
  response: BrowseResponseSchema,
})

export const post1IndexesIndexNameHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  json: z
    .object({})
    .meta({ examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }] }),
  response: z.strictObject({
    createdAt: CreatedAtSchema,
    taskID: TaskIDSchema,
    objectID: ObjectIDSchema.exactOptional(),
  }),
})

export const delete1IndexesIndexNameHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  response: z
    .strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema })
    .meta({ description: 'Response, taskID, and deletion timestamp.' }),
})

export const get1IndexesIndexNameObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: ObjectIDSchema,
  }),
  query: z.object({
    attributesToRetrieve: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({}).meta({ description: 'The requested record.' }),
})

export const put1IndexesIndexNameObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: ObjectIDSchema,
  }),
  json: z
    .object({})
    .meta({ examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }] }),
  response: z
    .strictObject({
      taskID: TaskIDSchema.exactOptional(),
      updatedAt: UpdatedAtSchema.exactOptional(),
      objectID: ObjectIDSchema.exactOptional(),
    })
    .meta({ description: 'Response, taskID, unique object identifier, and an update timestamp.' }),
})

export const delete1IndexesIndexNameObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: ObjectIDSchema,
  }),
  response: z
    .strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema })
    .meta({ description: 'Response, taskID, and deletion timestamp.' }),
})

export const post1IndexesIndexNameDeleteByQueryHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  json: DeleteByParamsSchema,
  response: UpdatedAtResponseSchema,
})

export const post1IndexesIndexNameClearHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  response: UpdatedAtResponseSchema,
})

export const post1IndexesIndexNameObjectIDPartialHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: ObjectIDSchema,
  }),
  query: z.object({ createIfNotExists: z.stringbool().default(true).exactOptional() }),
  json: z.object({}).meta({ description: 'Attributes to update.' }),
  response: z
    .strictObject({
      taskID: TaskIDSchema.exactOptional(),
      updatedAt: UpdatedAtSchema.exactOptional(),
      objectID: ObjectIDSchema.exactOptional(),
    })
    .meta({ description: 'Response, taskID, unique object identifier, and an update timestamp.' }),
})

export const post1IndexesIndexNameBatchHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  json: BatchWriteParamsSchema,
  response: BatchResponseSchema,
})

export const post1IndexesBatchHandler = defineHandler({
  json: z
    .strictObject({
      requests: z.array(
        z.strictObject({
          action: ActionSchema,
          body: z
            .object({})
            .meta({ description: 'Operation arguments (varies with specified `action`).' })
            .exactOptional(),
          indexName: IndexNameSchema,
        }),
      ),
    })
    .meta({ description: 'Batch parameters.' }),
  response: z.strictObject({
    taskID: z
      .record(z.string(), TaskIDSchema)
      .meta({ description: 'Task IDs. One for each index.' }),
    objectIDs: ObjectIDsSchema,
  }),
})

export const post1IndexesObjectsHandler = defineHandler({
  json: z
    .strictObject({
      requests: z.array(
        z
          .strictObject({
            attributesToRetrieve: z
              .array(z.string())
              .meta({
                description:
                  'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                examples: [['author', 'title', 'content']],
              })
              .exactOptional(),
            objectID: z
              .string()
              .meta({
                description: 'Object ID for the record to retrieve.',
                examples: ['product-1'],
              }),
            indexName: z
              .string()
              .meta({
                description: 'Index from which to retrieve the records.',
                examples: ['books'],
              }),
          })
          .meta({ description: 'Request body for retrieving records.' }),
      ),
    })
    .meta({ description: 'Request parameters.' }),
  response: z.strictObject({
    message: z
      .string()
      .meta({
        description: 'An optional status message.',
        examples: ['Index INDEX_NAME does not exist.'],
      })
      .exactOptional(),
    results: z
      .array(
        z
          .object({})
          .nullable()
          .meta({
            description:
              "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
          }),
      )
      .meta({ description: 'Retrieved records.' }),
  }),
})

export const get1IndexesIndexNameSettingsHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  query: z.object({
    getVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: SettingsResponseSchema,
})

export const put1IndexesIndexNameSettingsHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  query: z.object({ forwardToReplicas: z.stringbool().exactOptional() }),
  json: IndexSettingsSchema,
  response: UpdatedAtResponseSchema,
})

export const get1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: z.string().meta({ examples: ['synonymID'] }),
  }),
  response: SynonymHitSchema,
})

export const put1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: z.string().meta({ examples: ['synonymID'] }),
  }),
  query: z.object({ forwardToReplicas: z.stringbool().exactOptional() }),
  json: SynonymHitSchema,
  response: z.strictObject({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema }),
})

export const delete1IndexesIndexNameSynonymsObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: z.string().meta({ examples: ['synonymID'] }),
  }),
  query: z.object({ forwardToReplicas: z.stringbool().exactOptional() }),
  response: z
    .strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema })
    .meta({ description: 'Response, taskID, and deletion timestamp.' }),
})

export const post1IndexesIndexNameSynonymsBatchHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  query: z.object({
    forwardToReplicas: z.stringbool().exactOptional(),
    replaceExistingSynonyms: z.stringbool().exactOptional(),
  }),
  json: SynonymHitsSchema,
  response: UpdatedAtResponseSchema,
})

export const post1IndexesIndexNameSynonymsClearHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  query: z.object({ forwardToReplicas: z.stringbool().exactOptional() }),
  response: UpdatedAtResponseSchema,
})

export const post1IndexesIndexNameSynonymsSearchHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  json: z.strictObject({
    query: QuerySchema.exactOptional(),
    type: SynonymTypeSchema.exactOptional(),
    page: PageSchema.exactOptional(),
    hitsPerPage: HitsPerPageSchema.exactOptional(),
  }),
  response: SearchSynonymsResponseSchema,
})

export const get1KeysHandler = defineHandler({
  response: z.strictObject({
    keys: z.array(GetApiKeyResponseSchema).meta({ description: 'API keys.' }),
  }),
})

export const post1KeysHandler = defineHandler({
  json: ApiKeySchema,
  response: AddApiKeyResponseSchema,
})

export const get1KeysKeyHandler = defineHandler({
  param: z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) }),
  response: GetApiKeyResponseSchema,
})

export const put1KeysKeyHandler = defineHandler({
  param: z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) }),
  json: ApiKeySchema,
  response: z.strictObject({ key: KeyStringSchema, updatedAt: UpdatedAtSchema }),
})

export const delete1KeysKeyHandler = defineHandler({
  param: z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) }),
  response: z.strictObject({ deletedAt: DeletedAtSchema }),
})

export const post1KeysKeyRestoreHandler = defineHandler({
  param: z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) }),
  response: AddApiKeyResponseSchema,
})

export const get1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: RuleIDSchema,
  }),
  response: RuleSchema,
})

export const put1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: RuleIDSchema,
  }),
  query: z.object({ forwardToReplicas: z.stringbool().exactOptional() }),
  json: RuleSchema,
  response: UpdatedAtResponseSchema,
})

export const delete1IndexesIndexNameRulesObjectIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    objectID: RuleIDSchema,
  }),
  query: z.object({ forwardToReplicas: z.stringbool().exactOptional() }),
  response: UpdatedAtResponseSchema,
})

export const post1IndexesIndexNameRulesBatchHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  query: z.object({
    forwardToReplicas: z.stringbool().exactOptional(),
    clearExistingRules: z.stringbool().exactOptional(),
  }),
  json: z.array(RuleSchema).meta({ description: 'Rules to add or replace.' }),
  response: UpdatedAtResponseSchema,
})

export const post1IndexesIndexNameRulesClearHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  query: z.object({ forwardToReplicas: z.stringbool().exactOptional() }),
  response: UpdatedAtResponseSchema,
})

export const post1IndexesIndexNameRulesSearchHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  json: z
    .strictObject({
      query: ParametersQuerySchema.exactOptional(),
      anchoring: AnchoringSchema.exactOptional(),
      context: z
        .string()
        .meta({
          description: 'Only return rules that match the context (exact match).',
          examples: ['mobile'],
        })
        .exactOptional(),
      page: ParametersPageSchema.exactOptional(),
      hitsPerPage: ParametersHitsPerPageSchema.exactOptional(),
      enabled: z
        .xor([
          z
            .boolean()
            .meta({
              description:
                'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
            }),
          z.null(),
        ])
        .default(null)
        .exactOptional(),
    })
    .meta({ description: 'Rules search parameters.' }),
  response: z.strictObject({
    hits: z.array(RuleSchema).meta({ description: 'Rules that matched the search criteria.' }),
    nbHits: z.int().meta({ description: 'Number of rules that matched the search criteria.' }),
    page: z.int().meta({ description: 'Current page.' }),
    nbPages: z.int().meta({ description: 'Number of pages.' }),
  }),
})

export const post1DictionariesDictionaryNameBatchHandler = defineHandler({
  param: z.object({ dictionaryName: DictionaryTypeSchema }),
  json: z
    .strictObject({
      clearExistingDictionaryEntries: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
        })
        .exactOptional(),
      requests: z
        .array(z.strictObject({ action: DictionaryActionSchema, body: DictionaryEntrySchema }))
        .meta({ description: 'List of additions and deletions to your dictionaries.' }),
    })
    .meta({ description: 'Request body for updating dictionary entries.' }),
  response: UpdatedAtResponseSchema,
})

export const post1DictionariesDictionaryNameSearchHandler = defineHandler({
  param: z.object({ dictionaryName: DictionaryTypeSchema }),
  json: z
    .strictObject({
      query: QuerySchema,
      page: PageSchema.exactOptional(),
      hitsPerPage: HitsPerPageSchema.exactOptional(),
      language: SupportedLanguageSchema.exactOptional(),
    })
    .meta({ description: 'Search parameter.' }),
  response: SearchDictionaryEntriesResponseSchema,
})

export const get1DictionariesSettingsHandler = defineHandler({
  response: z.strictObject({ disableStandardEntries: StandardEntriesSchema }),
})

export const put1DictionariesSettingsHandler = defineHandler({
  json: z
    .strictObject({ disableStandardEntries: StandardEntriesSchema })
    .meta({
      description: 'Turn on or off the built-in Algolia stop words for a specific language.\n',
    }),
  response: UpdatedAtResponseSchema,
})

export const get1DictionariesLanguagesHandler = defineHandler({
  response: z.record(z.string(), LanguagesSchema),
})

export const get1ClustersMappingHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(null)
          .nullable(),
      )
      .exactOptional(),
    hitsPerPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z
    .object({ userIDs: z.array(UserIdSchema).meta({ description: 'User IDs.' }) })
    .meta({ description: 'User ID data.' }),
})

export const post1ClustersMappingHandler = defineHandler({
  header: z.object({ 'x-algolia-user-id': UserIDSchema }),
  json: z
    .strictObject({ cluster: ClusterNameSchema })
    .meta({ description: 'Assign userID parameters.' }),
  response: z
    .strictObject({ createdAt: CreatedAtSchema })
    .meta({ description: 'Response and creation timestamp.' }),
})

export const post1ClustersMappingBatchHandler = defineHandler({
  header: z.object({ 'x-algolia-user-id': UserIDSchema }),
  json: z
    .strictObject({
      cluster: ClusterNameSchema,
      users: z
        .array(z.string())
        .meta({ description: 'User IDs to assign.', examples: [['einstein', 'bohr', 'feynman']] }),
    })
    .meta({ description: 'Assign userID parameters.' }),
  response: z
    .strictObject({ createdAt: CreatedAtSchema })
    .meta({ description: 'Response and creation timestamp.' }),
})

export const get1ClustersMappingTopHandler = defineHandler({
  response: z
    .object({
      topUsers: z
        .array(z.record(z.string(), z.array(UserIdSchema)))
        .meta({
          description:
            'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
        }),
    })
    .meta({ description: 'User IDs and clusters.' }),
})

export const get1ClustersMappingUserIDHandler = defineHandler({
  param: z.object({ userID: UserIDSchema }),
  response: UserIdSchema,
})

export const delete1ClustersMappingUserIDHandler = defineHandler({
  param: z.object({ userID: UserIDSchema }),
  response: z.strictObject({ deletedAt: DeletedAtSchema }),
})

export const get1ClustersHandler = defineHandler({
  response: z
    .object({
      topUsers: z
        .array(ClusterNameSchema)
        .meta({
          description:
            'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
        }),
    })
    .meta({ description: 'Clusters.' }),
})

export const post1ClustersMappingSearchHandler = defineHandler({
  json: z
    .strictObject({
      query: z.string(),
      clusterName: ClusterNameSchema.exactOptional(),
      page: PageSchema.exactOptional(),
      hitsPerPage: HitsPerPageSchema.exactOptional(),
    })
    .meta({ description: 'OK' }),
  response: z
    .object({
      hits: z
        .array(
          z.object({
            userID: UserIDSchema,
            clusterName: ClusterNameSchema,
            nbRecords: NbRecordsSchema,
            dataSize: DataSizeSchema,
            objectID: z
              .string()
              .meta({ description: 'userID of the requested user. Same as userID.' }),
            _highlightResult: z.object({
              userID: HighlightResultSchema,
              clusterName: HighlightResultSchema,
            }),
          }),
        )
        .meta({ description: 'User objects that match the query.' }),
      nbHits: NbHitsSchema,
      page: PageSchema,
      hitsPerPage: ParametersHitsPerPageSchema,
      updatedAt: UpdatedAtSchema,
    })
    .meta({ description: 'userIDs data.' }),
})

export const get1ClustersMappingPendingHandler = defineHandler({
  query: z.object({ getClusters: z.stringbool().exactOptional() }),
  response: z.strictObject({
    pending: z
      .boolean()
      .meta({
        description: 'Whether there are clusters undergoing migration, creation, or deletion.',
      }),
    clusters: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'Cluster pending mapping state: migrating, creating, deleting.\n' })
      .exactOptional(),
  }),
})

export const get1SecuritySourcesHandler = defineHandler({ response: SourcesSchema })

export const put1SecuritySourcesHandler = defineHandler({
  json: SourcesSchema,
  response: z.strictObject({ updatedAt: UpdatedAtSchema }),
})

export const post1SecuritySourcesAppendHandler = defineHandler({
  json: SourceSchema,
  response: z
    .strictObject({ createdAt: CreatedAtSchema })
    .meta({ description: 'Response and creation timestamp.' }),
})

export const delete1SecuritySourcesSourceHandler = defineHandler({
  param: z.object({ source: z.string().meta({ examples: ['10.0.0.1/32'] }) }),
  response: z.strictObject({ deletedAt: DeletedAtSchema }),
})

export const get1LogsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(1000),
      )
      .default(10)
      .exactOptional(),
    indexName: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    type: LogTypeSchema.exactOptional(),
  }),
  response: z.strictObject({
    logs: z.array(
      z.object({
        cid: z
          .string()
          .meta({
            description:
              "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
            examples: ['MyAppl-1tMcE-a7BqLm2Pd0Z'],
          })
          .exactOptional(),
        timestamp: z
          .string()
          .meta({
            description: 'Date and time of the API request, in RFC 3339 format.',
            examples: ['2023-03-08T12:34:56Z'],
          }),
        method: z.string().meta({ description: 'HTTP method of the request.', examples: ['GET'] }),
        answer_code: z
          .string()
          .meta({ description: 'HTTP status code of the response.', examples: ['200'] }),
        query_body: z
          .string()
          .max(1000)
          .meta({
            description: 'Request body.',
            examples: [
              '{\\n \\"requests\\": [\\n  {\\n   \\"indexName\\": \\"best_buy\\",\\n   \\"params\\": \\"query=&hitsPerPage=10&page=0&attributesToRetrieve=*&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&getRankingInfo=1&facets=%5B%22brand%22%2C%22categories%22%2C%22free_shipping%22%2C%22type%22%5D&tagFilters=\\"\\n  }\\n ]\\n}\\n',
            ],
          }),
        answer: z
          .string()
          .max(1000)
          .meta({
            description: 'Response body.',
            examples: [
              '\'n{\\n "results": [\\n  {\\n   "hits": [\\n    {\\n     "name": "Amazon - Fire TV Stick",\\n     "description": "Amazon Fire TV Stick connects to your TV\'s HDMI port. Just grab and go to enjoy Netflix, Prime Instant Video, Hulu Plus, YouTube.com, music, and much more.",\\n     "brand": "Amazon",\\n     "categories": [\\n      "TV & Home Theater",\\n      "Streaming Media Players"\\n     ],\\n     "hierarchicalCategories": {\\n      "lvl0": "TV & Home Theater",\\n      "lvl1": "TV & Home Theater > Streaming Media Players"\\n     },\\n     "type": "Streaming media player",\\n     "price": 39.99,\\n     "price_range": "1 }\\n   ]\\n  }\\n ]\\n}\'\n',
            ],
          }),
        url: z.string().meta({ description: 'URL of the API endpoint.', examples: ['/1/indexes'] }),
        ip: z
          .ipv4()
          .meta({
            description: 'IP address of the client that performed the request.',
            examples: ['93.184.216.34'],
          }),
        query_headers: z
          .string()
          .meta({
            description: 'Request headers (API keys are obfuscated).',
            examples: [
              'User-Agent: curl/7.24.0 (x86_64-apple-darwin12.0) libcurl/7.24.0 OpenSSL/0.9.8x zlib/1.2.5\\nHost: example.com\\nAccept: */*\\nContent-Type: application/json; charset=utf-8\\nX-Algolia-API-Key: 20f***************************\\nX-Algolia-Application-Id: MyApplicationID\\n',
            ],
          }),
        sha1: z
          .string()
          .meta({
            description: 'SHA1 signature of the log entry.',
            examples: ['26c53bd7e38ca71f4741b71994cd94a600b7ac68'],
          }),
        nb_api_calls: z
          .string()
          .meta({ description: 'Number of API requests.', examples: ['1'] })
          .exactOptional(),
        processing_time_ms: z
          .string()
          .meta({
            description:
              "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
            examples: ['2'],
          }),
        index: z
          .string()
          .meta({ description: 'Index targeted by the query.', examples: ['products'] })
          .exactOptional(),
        query_params: z
          .string()
          .meta({
            description: 'Query parameters sent with the request.',
            examples: ['query=georgia&attributesToRetrieve=name,city,country'],
          })
          .exactOptional(),
        query_nb_hits: z
          .string()
          .meta({
            description: 'Number of search results (hits) returned for the query.',
            examples: ['1'],
          })
          .exactOptional(),
        inner_queries: z
          .array(
            z.object({
              index_name: z
                .string()
                .meta({ description: 'Index targeted by the query.', examples: ['products'] })
                .exactOptional(),
              user_token: z
                .string()
                .meta({ description: 'A user identifier.', examples: ['93.189.166.128'] })
                .exactOptional(),
              query_id: z
                .string()
                .meta({
                  description: 'Unique query identifier.',
                  examples: ['96f59a3145dd9bd8963dc223950507c8'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Queries performed for the given request.' })
          .exactOptional(),
      }),
    ),
  }),
})

export const get1TaskTaskIDHandler = defineHandler({
  param: z.object({
    taskID: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1506303845001] }),
  }),
  response: GetTaskResponseSchema,
})

export const get1IndexesIndexNameTaskTaskIDHandler = defineHandler({
  param: z.object({
    indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
    taskID: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1506303845001] }),
  }),
  response: GetTaskResponseSchema,
})

export const post1IndexesIndexNameOperationHandler = defineHandler({
  param: z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
  json: z.strictObject({
    operation: OperationTypeSchema,
    destination: IndexNameSchema,
    scope: z
      .array(ScopeTypeSchema)
      .meta({
        description:
          '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
      })
      .exactOptional(),
  }),
  response: UpdatedAtResponseSchema,
})

export const get1IndexesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .default(null)
          .nullable(),
      )
      .exactOptional(),
    hitsPerPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
  response: ListIndicesResponseSchema,
})

export const getWaitForApiKeyHandler = defineHandler({
  query: z.object({
    key: z.string(),
    operation: ApiKeyOperationSchema,
    apiKey: z
      .strictObject({
        acl: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AclSchema),
          )
          .default([])
          .meta({
            description:
              "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
            examples: [['search', 'addObject']],
          }),
        description: z
          .string()
          .default('')
          .meta({
            description: 'Description of an API key to help you identify this API key.',
            examples: ['Used for indexing by the CLI'],
          })
          .exactOptional(),
        indexes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({
            description:
              'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
            examples: [['dev_*', 'prod_en_products']],
          })
          .exactOptional(),
        maxHitsPerQuery: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({
            description:
              'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
          })
          .exactOptional(),
        maxQueriesPerIPPerHour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({
            description:
              "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
          })
          .exactOptional(),
        queryParameters: z
          .string()
          .default('')
          .meta({
            description:
              'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
            examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
          })
          .exactOptional(),
        referers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({
            description:
              'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
            examples: [['*algolia.com*']],
          })
          .exactOptional(),
        validity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({
            description:
              "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
            examples: [86400],
          })
          .exactOptional(),
      })
      .meta({ description: 'API key object.' })
      .exactOptional(),
  }),
  response: GetApiKeyResponseSchema,
})

export const getWaitForTaskHandler = defineHandler({
  query: z.object({ indexName: z.string(), taskID: z.coerce.bigint().pipe(z.int64()) }),
  response: GetTaskResponseSchema,
})

export const getWaitForAppTaskHandler = defineHandler({
  query: z.object({ taskID: z.coerce.bigint().pipe(z.int64()) }),
  response: GetTaskResponseSchema,
})

export const getBrowseObjectsHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    browseParams: z.intersection(
      z
        .intersection(
          z.intersection(
            z.intersection(
              SearchParamsQuerySchema,
              z.strictObject({
                similarQuery: SimilarQuerySchema.exactOptional(),
                filters: FiltersSchema.exactOptional(),
                facetFilters: z
                  .union([
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(FacetFiltersSchema),
                    ),
                    z.string(),
                  ])
                  .meta({
                    description:
                      "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
                    examples: [[['category:Book', 'category:-Movie'], 'author:John Doe']],
                  })
                  .exactOptional(),
                optionalFilters: z
                  .union([
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(OptionalFiltersSchema),
                    ),
                    z.string(),
                  ])
                  .meta({
                    description:
                      "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
                    examples: [['category:Book', 'author:John Doe']],
                  })
                  .exactOptional(),
                numericFilters: z
                  .union([
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(NumericFiltersSchema),
                    ),
                    z.string(),
                  ])
                  .meta({
                    description:
                      'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
                    examples: [[['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000']],
                  })
                  .exactOptional(),
                tagFilters: z
                  .union([
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TagFiltersSchema),
                    ),
                    z.string(),
                  ])
                  .meta({
                    description:
                      "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
                    examples: [[['Book', 'Movie'], 'SciFi']],
                  })
                  .exactOptional(),
                sumOrFiltersScores: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
                  })
                  .exactOptional(),
                restrictSearchableAttributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .default([])
                  .meta({
                    description:
                      'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
                    examples: [['title', 'author']],
                  })
                  .exactOptional(),
                facets: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .default([])
                  .meta({
                    description:
                      'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
                    examples: [['*']],
                  })
                  .exactOptional(),
                facetingAfterDistinct: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
                  })
                  .exactOptional(),
                page: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .default(0)
                  .meta({ description: 'Page of search results to retrieve.' })
                  .exactOptional(),
                offset: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Position of the first hit to retrieve.' })
                  .exactOptional(),
                length: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(1000),
                  )
                  .meta({
                    description: 'Number of hits to retrieve (used in combination with `offset`).',
                  })
                  .exactOptional(),
                aroundLatLng: AroundLatLngSchema.exactOptional(),
                aroundLatLngViaIP: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description: "Whether to obtain the coordinates from the request's IP address.",
                  })
                  .exactOptional(),
                aroundRadius: z
                  .union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(1),
                      )
                      .meta({
                        description: 'Maximum search radius around a central location in meters.',
                      }),
                    AroundRadiusAllSchema,
                  ])
                  .meta({
                    description:
                      'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
                  })
                  .exactOptional(),
                aroundPrecision: z
                  .union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .default(10)
                      .meta({
                        description:
                          'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
                      }),
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            from: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                                examples: [20],
                              })
                              .exactOptional(),
                            value: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Range object with lower and upper values in meters to define custom ranges.',
                          }),
                      ),
                    ),
                  ])
                  .meta({
                    description:
                      'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
                  })
                  .exactOptional(),
                minimumAroundRadius: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({
                    description:
                      "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
                  })
                  .exactOptional(),
                insideBoundingBox: z
                  .union([
                    z.string(),
                    z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z
                              .array(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                              )
                              .length(4),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
                        examples: [
                          [
                            [47.3165, 4.9665, 47.3424, 5.0201],
                            [40.9234, 2.1185, 38.643, 1.9916],
                          ],
                        ],
                      }),
                  ])
                  .exactOptional(),
                insidePolygon: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z
                          .array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          )
                          .min(6)
                          .max(20000),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
                    examples: [
                      [
                        [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
                        [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
                      ],
                    ],
                  })
                  .exactOptional(),
                naturalLanguages: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(SupportedLanguageSchema),
                  )
                  .default([])
                  .meta({
                    description:
                      'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
                  })
                  .exactOptional(),
                ruleContexts: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .default([])
                  .meta({
                    description:
                      'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
                    examples: [['mobile']],
                  })
                  .exactOptional(),
                personalizationImpact: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(100),
                  )
                  .default(100)
                  .meta({
                    description:
                      'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
                  })
                  .exactOptional(),
                userToken: UserTokenSchema.exactOptional(),
                getRankingInfo: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Whether the search response should include detailed ranking information.',
                  })
                  .exactOptional(),
                synonyms: z
                  .stringbool()
                  .default(true)
                  .meta({
                    description:
                      "Whether to take into account an index's synonyms for this search.",
                  })
                  .exactOptional(),
                clickAnalytics: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
                  })
                  .exactOptional(),
                analytics: z
                  .stringbool()
                  .default(true)
                  .meta({ description: 'Whether this search will be included in Analytics.' })
                  .exactOptional(),
                analyticsTags: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .default([])
                  .meta({
                    description:
                      'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
                  })
                  .exactOptional(),
                percentileComputation: z
                  .stringbool()
                  .default(true)
                  .meta({
                    description:
                      'Whether to include this search when calculating processing-time percentiles.',
                  })
                  .exactOptional(),
                enableABTest: z
                  .stringbool()
                  .default(true)
                  .meta({ description: 'Whether to enable A/B testing for this search.' })
                  .exactOptional(),
              }),
            ),
            z.strictObject({
              attributesToRetrieve: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default(['*'])
                .meta({
                  description:
                    'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
                  examples: [['author', 'title', 'content']],
                })
                .exactOptional(),
              ranking: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default([
                  'typo',
                  'geo',
                  'words',
                  'filters',
                  'proximity',
                  'attribute',
                  'exact',
                  'custom',
                ])
                .meta({
                  description:
                    'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
                })
                .exactOptional(),
              relevancyStrictness: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(100)
                .meta({
                  description:
                    "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
                  examples: [90],
                })
                .exactOptional(),
              attributesToHighlight: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description:
                    'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
                  examples: [['author', 'title', 'conten', 'content']],
                })
                .exactOptional(),
              attributesToSnippet: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default([])
                .meta({
                  description:
                    'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
                  examples: [['content:80', 'description']],
                })
                .exactOptional(),
              highlightPreTag: HighlightPreTagSchema.exactOptional(),
              highlightPostTag: HighlightPostTagSchema.exactOptional(),
              snippetEllipsisText: SnippetEllipsisTextSchema.exactOptional(),
              restrictHighlightAndSnippetArrays: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
                })
                .exactOptional(),
              hitsPerPage: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(1000),
                )
                .default(20)
                .meta({ description: 'Number of hits per page.' })
                .exactOptional(),
              minWordSizefor1Typo: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(4)
                .meta({
                  description:
                    'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                })
                .exactOptional(),
              minWordSizefor2Typos: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(8)
                .meta({
                  description:
                    'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                })
                .exactOptional(),
              typoTolerance: z
                .union([
                  z
                    .stringbool()
                    .default(true)
                    .meta({
                      description:
                        'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
                    }),
                  TypoToleranceEnumSchema,
                ])
                .meta({
                  description:
                    'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
                })
                .exactOptional(),
              allowTyposOnNumericTokens: z
                .stringbool()
                .default(true)
                .meta({
                  description:
                    'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
                })
                .exactOptional(),
              disableTypoToleranceOnAttributes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default([])
                .meta({
                  description:
                    'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
                  examples: [['sku']],
                })
                .exactOptional(),
              ignorePlurals: z
                .union([
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(SupportedLanguageSchema),
                    )
                    .meta({
                      description:
                        'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
                    }),
                  BooleanStringSchema,
                  z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
                    }),
                ])
                .meta({
                  description:
                    'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
                  examples: [['ca', 'es']],
                })
                .exactOptional(),
              removeStopWords: z
                .union([
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(SupportedLanguageSchema),
                    )
                    .meta({
                      description:
                        'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
                    }),
                  z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
                    }),
                ])
                .meta({
                  description:
                    'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
                  examples: [['ca', 'es']],
                })
                .exactOptional(),
              queryLanguages: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(SupportedLanguageSchema),
                )
                .default([])
                .meta({
                  description:
                    "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
                  examples: [['es']],
                })
                .exactOptional(),
              decompoundQuery: z
                .stringbool()
                .default(true)
                .meta({
                  description:
                    "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
                })
                .exactOptional(),
              enableRules: z
                .stringbool()
                .default(true)
                .meta({ description: 'Whether to enable rules.' })
                .exactOptional(),
              enablePersonalization: z
                .stringbool()
                .default(false)
                .meta({ description: 'Whether to enable Personalization.' })
                .exactOptional(),
              queryType: QueryTypeSchema.exactOptional(),
              removeWordsIfNoResults: RemoveWordsIfNoResultsSchema.exactOptional(),
              mode: ModeSchema.exactOptional(),
              semanticSearch: z
                .object({
                  eventSources: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .union([
                          z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
                            }),
                          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                        ])
                        .nullable(),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
                })
                .exactOptional(),
              advancedSyntax: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
                })
                .exactOptional(),
              optionalWords: z
                .union([
                  z.string(),
                  z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .default([])
                    .meta({
                      description:
                        'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
                      examples: [['blue', 'iphone case']],
                    }),
                ])
                .meta({
                  description:
                    'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
                })
                .exactOptional(),
              disableExactOnAttributes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default([])
                .meta({
                  description:
                    'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
                  examples: [['description']],
                })
                .exactOptional(),
              exactOnSingleWordQuery: ExactOnSingleWordQuerySchema.exactOptional(),
              alternativesAsExact: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AlternativesAsExactSchema),
                )
                .default(['ignorePlurals', 'singleWordSynonym'])
                .meta({
                  description:
                    'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
                })
                .exactOptional(),
              advancedSyntaxFeatures: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AdvancedSyntaxFeaturesSchema),
                )
                .default(['exactPhrase', 'excludeWords'])
                .meta({
                  description:
                    'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
                })
                .exactOptional(),
              distinct: z
                .union([
                  z
                    .stringbool()
                    .meta({
                      description:
                        'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
                    }),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0).max(4),
                    )
                    .default(0)
                    .meta({
                      description:
                        "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
                    }),
                ])
                .meta({
                  description:
                    'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
                  examples: [1],
                })
                .exactOptional(),
              replaceSynonymsInHighlight: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
                })
                .exactOptional(),
              minProximity: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(7),
                )
                .default(1)
                .meta({
                  description:
                    'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
                })
                .exactOptional(),
              responseFields: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default(['*'])
                .meta({
                  description:
                    "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
                })
                .exactOptional(),
              maxValuesPerFacet: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().max(1000),
                )
                .default(100)
                .meta({ description: 'Maximum number of facet values to return for each facet.' })
                .exactOptional(),
              sortFacetValuesBy: SortFacetValuesBySchema.exactOptional(),
              attributeCriteriaComputedByMinProximity: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
                })
                .exactOptional(),
              attributeCriteriaComputedBy: AttributeCriteriaComputedBySchema.exactOptional(),
              renderingContent: z
                .strictObject({
                  facetOrdering: z
                    .strictObject({
                      facets: z
                        .strictObject({
                          order: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Order of facet names.' })
                        .exactOptional(),
                      values: z
                        .record(
                          z.string(),
                          z.strictObject({
                            order: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .meta({
                                description:
                                  'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                              })
                              .exactOptional(),
                            sortRemainingBy: SortRemainingBySchema.exactOptional(),
                            hide: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .meta({ description: 'Hide facet values.' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Order of facet values. One object for each facet.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Order of facet names and facet values in your UI.' })
                    .exactOptional(),
                  redirect: RedirectURLSchema.exactOptional(),
                  widgets: z
                    .strictObject({
                      banners: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .strictObject({
                                image: z
                                  .strictObject({
                                    urls: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(BannerImageUrlSchema),
                                      )
                                      .exactOptional(),
                                    title: z.string().exactOptional(),
                                  })
                                  .meta({ description: 'Image to show inside a banner.' })
                                  .exactOptional(),
                                link: BannerLinkSchema.exactOptional(),
                              })
                              .meta({
                                description: 'Banner with image and link to redirect users.',
                              }),
                          ),
                        )
                        .meta({
                          description:
                            'Banners defined in the Merchandising Studio for a given search.',
                        })
                        .exactOptional(),
                      resultCard: z
                        .strictObject({
                          enabled: z
                            .stringbool()
                            .meta({
                              description:
                                'Whether to show the Result Card for the current search.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Agent Studio Result Card to display for a given search.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Widgets returned from any rules that are applied to the current search.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
                })
                .exactOptional(),
              enableReRanking: z
                .stringbool()
                .default(true)
                .meta({
                  description:
                    'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
                })
                .exactOptional(),
              reRankingApplyFilter: z
                .union([
                  z
                    .union([
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ReRankingApplyFilterSchema),
                      ),
                      z.string(),
                    ])
                    .meta({
                      description:
                        'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
                    }),
                  z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                ])
                .exactOptional(),
            }),
          ),
          z.strictObject({
            allowReRankingOnPersonalization: z
              .stringbool()
              .default(false)
              .meta({
                description:
                  "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Each parameter value, including the `query` must not be larger than 512 bytes.',
        }),
      CursorSchema,
    ),
  }),
})

export const getGenerateSecuredApiKeyHandler = defineHandler({
  query: z.object({
    parentApiKey: z.string(),
    restrictions: z.strictObject({
      searchParams: z
        .intersection(
          z.intersection(
            z.intersection(
              SearchParamsQuerySchema,
              z.strictObject({
                similarQuery: SimilarQuerySchema.exactOptional(),
                filters: FiltersSchema.exactOptional(),
                facetFilters: z
                  .union([
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(FacetFiltersSchema),
                    ),
                    z.string(),
                  ])
                  .meta({
                    description:
                      "Filter the search by facet values, so that only records with the same facet values are retrieved.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\n- `[filter1, filter2]` is interpreted as `filter1 AND filter2`.\n- `[[filter1, filter2], filter3]` is interpreted as `filter1 OR filter2 AND filter3`.\n- `facet:-value` is interpreted as `NOT facet:value`.\n\nWhile it's best to avoid attributes that start with a `-`, you can still filter them by escaping with a backslash:\n`facet:\\-value`.\n",
                    examples: [[['category:Book', 'category:-Movie'], 'author:John Doe']],
                  })
                  .exactOptional(),
                optionalFilters: z
                  .union([
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(OptionalFiltersSchema),
                    ),
                    z.string(),
                  ])
                  .meta({
                    description:
                      "Filters to promote or demote records in the search results.\n\nOptional filters work like facet filters, but they don't exclude records from the search results.\nRecords that match the optional filter rank before records that don't match.\nIf you're using a negative filter `facet:-value`, matching records rank after records that don't match.\n\n- Optional filters are applied _after_ sort-by attributes.\n- Optional filters are applied _before_ custom ranking attributes (in the default [ranking](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria)).\n- Optional filters don't work with numeric attributes.\n- On virtual replicas, optional filters are applied _after_ the replica's [relevant sort](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort).\n",
                    examples: [['category:Book', 'author:John Doe']],
                  })
                  .exactOptional(),
                numericFilters: z
                  .union([
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(NumericFiltersSchema),
                    ),
                    z.string(),
                  ])
                  .meta({
                    description:
                      'Filter by numeric facets.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nYou can use numeric comparison operators: `<`, `<=`, `=`, `!=`, `>`, `>=`.\nComparisons are precise up to 3 decimals.\nYou can also provide ranges: `facet:<lower> TO <upper>`. The range includes the lower and upper boundaries.\nThe same combination rules apply as for `facetFilters`.\n',
                    examples: [[['inStock = 1', 'deliveryDate < 1441755506'], 'price < 1000']],
                  })
                  .exactOptional(),
                tagFilters: z
                  .union([
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TagFiltersSchema),
                    ),
                    z.string(),
                  ])
                  .meta({
                    description:
                      "Filter the search by values of the special `_tags` attribute.\n\n**Prefer using the `filters` parameter, which supports all filter types and combinations with boolean operators.**\n\nDifferent from regular facets, `_tags` can only be used for filtering (including or excluding records).\nYou won't get a facet count.\nThe same combination and escaping rules apply as for `facetFilters`.\n",
                    examples: [[['Book', 'Movie'], 'SciFi']],
                  })
                  .exactOptional(),
                sumOrFiltersScores: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Whether to sum all filter scores.\nIf true, all filter scores are summed.\nOtherwise, the maximum filter score is kept.\nFor more information, see [filter scores](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/in-depth/filter-scoring/#accumulate-scores-with-sumorfiltersscores).\n',
                  })
                  .exactOptional(),
                restrictSearchableAttributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .default([])
                  .meta({
                    description:
                      'Restricts a search to a subset of your searchable attributes.\nAttribute names are case-sensitive.\n',
                    examples: [['title', 'author']],
                  })
                  .exactOptional(),
                facets: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .default([])
                  .meta({
                    description:
                      'Facets for which to retrieve facet values that match the search criteria and the number of matching facet values.\nTo retrieve all facets, use the wildcard character `*`.\nFor more information, see [facets](https://www.algolia.com/doc/guides/managing-results/refine-results/faceting/#contextual-facet-values-and-counts).\n',
                    examples: [['*']],
                  })
                  .exactOptional(),
                facetingAfterDistinct: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      "Whether faceting should be applied after deduplication with `distinct`.\nThis leads to accurate facet counts when using faceting in combination with `distinct`.\nIt's usually better to use `afterDistinct` modifiers in the `attributesForFaceting` setting,\nas `facetingAfterDistinct` only computes correct facet counts if all records have the same facet values for the `attributeForDistinct`.\n",
                  })
                  .exactOptional(),
                page: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .default(0)
                  .meta({ description: 'Page of search results to retrieve.' })
                  .exactOptional(),
                offset: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Position of the first hit to retrieve.' })
                  .exactOptional(),
                length: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(1000),
                  )
                  .meta({
                    description: 'Number of hits to retrieve (used in combination with `offset`).',
                  })
                  .exactOptional(),
                aroundLatLng: AroundLatLngSchema.exactOptional(),
                aroundLatLngViaIP: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description: "Whether to obtain the coordinates from the request's IP address.",
                  })
                  .exactOptional(),
                aroundRadius: z
                  .union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(1),
                      )
                      .meta({
                        description: 'Maximum search radius around a central location in meters.',
                      }),
                    AroundRadiusAllSchema,
                  ])
                  .meta({
                    description:
                      'Maximum radius for a search around a central location.\n\nThis parameter works in combination with the `aroundLatLng` and `aroundLatLngViaIP` parameters.\nBy default, the search radius is determined automatically from the density of hits around the central location.\nThe search radius is small if there are many hits close to the central coordinates.\n',
                  })
                  .exactOptional(),
                aroundPrecision: z
                  .union([
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .default(10)
                      .meta({
                        description:
                          'Distance in meters to group results by similar distances.\n\nFor example, if you set `aroundPrecision` to 100, records wihin 100 meters to the central coordinate are considered to have the same distance,\nas are records between 100 and 199 meters.\n',
                      }),
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            from: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  'Lower boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                                examples: [20],
                              })
                              .exactOptional(),
                            value: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  'Upper boundary of a range in meters. The Geo ranking criterion considers all records within the range to be equal.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Range object with lower and upper values in meters to define custom ranges.',
                          }),
                      ),
                    ),
                  ])
                  .meta({
                    description:
                      'Precision of a coordinate-based search in meters to group results with similar distances.\n\nThe Geo ranking criterion considers all matches within the same range of distances to be equal.\n',
                  })
                  .exactOptional(),
                minimumAroundRadius: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1),
                  )
                  .meta({
                    description:
                      "Minimum radius (in meters) for a search around a location when `aroundRadius` isn't set.",
                  })
                  .exactOptional(),
                insideBoundingBox: z
                  .union([
                    z.string(),
                    z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z
                              .array(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                              )
                              .length(4),
                          ),
                        ),
                      )
                      .meta({
                        description:
                          'Coordinates for a rectangular area in which to search.\n\nEach bounding box is defined by the two opposite points of its diagonal, and expressed as latitude and longitude pair:\n`[p1 lat, p1 long, p2 lat, p2 long]`.\nProvide multiple bounding boxes as nested arrays.\nFor more information, see [rectangular area](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\n',
                        examples: [
                          [
                            [47.3165, 4.9665, 47.3424, 5.0201],
                            [40.9234, 2.1185, 38.643, 1.9916],
                          ],
                        ],
                      }),
                  ])
                  .exactOptional(),
                insidePolygon: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z
                          .array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          )
                          .min(6)
                          .max(20000),
                      ),
                    ),
                  )
                  .meta({
                    description:
                      'Coordinates of a polygon in which to search.\n\nPolygons are defined by 3 to 10,000 points. Each point is represented by its latitude and longitude.\nProvide multiple polygons as nested arrays.\nFor more information, see [filtering inside polygons](https://www.algolia.com/doc/guides/managing-results/refine-results/geolocation/#filtering-inside-rectangular-or-polygonal-areas).\nThis parameter is ignored if you also specify `insideBoundingBox`.\n',
                    examples: [
                      [
                        [47.3165, 4.9665, 47.3424, 5.0201, 47.32, 4.9],
                        [40.9234, 2.1185, 38.643, 1.9916, 39.2587, 2.0104],
                      ],
                    ],
                  })
                  .exactOptional(),
                naturalLanguages: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(SupportedLanguageSchema),
                  )
                  .default([])
                  .meta({
                    description:
                      'ISO language codes that adjust settings that are useful for processing natural language queries (as opposed to keyword searches).\n- Sets `removeStopWords` and `ignorePlurals` to the list of provided languages.\n- Sets `removeWordsIfNoResults` to `allOptional`.\n- Adds a `natural_language` attribute to `ruleContexts` and `analyticsTags`.\n',
                  })
                  .exactOptional(),
                ruleContexts: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .default([])
                  .meta({
                    description:
                      'Assigns a rule context to the search query.\n[Rule contexts](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/how-to/customize-search-results-by-platform/#assign-context) are strings that you can use to trigger matching rules.\n',
                    examples: [['mobile']],
                  })
                  .exactOptional(),
                personalizationImpact: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(100),
                  )
                  .default(100)
                  .meta({
                    description:
                      'Impact that Personalization should have on this search.\nThe higher this value is, the more Personalization determines the ranking compared to other factors.\nFor more information, see [Understanding Personalization impact](https://www.algolia.com/doc/guides/personalization/personalizing-results/in-depth/configuring-personalization/#understanding-personalization-impact).\n',
                  })
                  .exactOptional(),
                userToken: UserTokenSchema.exactOptional(),
                getRankingInfo: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Whether the search response should include detailed ranking information.',
                  })
                  .exactOptional(),
                synonyms: z
                  .stringbool()
                  .default(true)
                  .meta({
                    description:
                      "Whether to take into account an index's synonyms for this search.",
                  })
                  .exactOptional(),
                clickAnalytics: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Whether to include a `queryID` attribute in the response.\nThe query ID is a unique identifier for a search query and is required for tracking [click and conversion events](https://www.algolia.com/doc/guides/sending-events/getting-started).\n',
                  })
                  .exactOptional(),
                analytics: z
                  .stringbool()
                  .default(true)
                  .meta({ description: 'Whether this search will be included in Analytics.' })
                  .exactOptional(),
                analyticsTags: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .default([])
                  .meta({
                    description:
                      'Tags to apply to the query for [segmenting analytics data](https://www.algolia.com/doc/guides/search-analytics/guides/segments).',
                  })
                  .exactOptional(),
                percentileComputation: z
                  .stringbool()
                  .default(true)
                  .meta({
                    description:
                      'Whether to include this search when calculating processing-time percentiles.',
                  })
                  .exactOptional(),
                enableABTest: z
                  .stringbool()
                  .default(true)
                  .meta({ description: 'Whether to enable A/B testing for this search.' })
                  .exactOptional(),
              }),
            ),
            z.strictObject({
              attributesToRetrieve: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default(['*'])
                .meta({
                  description:
                    'Attributes to include in the API response.\nTo reduce the size of your response, you can retrieve only some of the attributes.\nAttribute names are case-sensitive\n- `*` retrieves all attributes, except attributes included in the `customRanking` and `unretrievableAttributes` settings.\n- To retrieve all attributes except a specific one, prefix the attribute with a dash and combine it with the `*`: `["*", "-ATTRIBUTE"]`.\n- The `objectID` attribute is always included.\n',
                  examples: [['author', 'title', 'content']],
                })
                .exactOptional(),
              ranking: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default([
                  'typo',
                  'geo',
                  'words',
                  'filters',
                  'proximity',
                  'attribute',
                  'exact',
                  'custom',
                ])
                .meta({
                  description:
                    'Determines the order in which Algolia returns your results.\n\nBy default, each entry corresponds to a [ranking criteria](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria).\nThe tie-breaking algorithm sequentially applies each criterion in the order they\'re specified.\nIf you configure a replica index for [sorting by an attribute](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/sort-by-attribute),\nyou put the sorting attribute at the top of the list.\n\n**Modifiers**\n\n- `asc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in ascending order.\n- `desc("ATTRIBUTE")`.\n  Sort the index by the values of an attribute, in descending order.\n\nBefore you modify the default setting,\ntest your changes in the dashboard,\nand by [A/B testing](https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing).\n',
                })
                .exactOptional(),
              relevancyStrictness: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(100)
                .meta({
                  description:
                    "Relevancy threshold below which less relevant results aren't included in the results.\nYou can only set `relevancyStrictness` on [virtual replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/replicas/#standard-and-virtual-replicas).\nUse this setting to strike a balance between the relevance and number of returned results.\n",
                  examples: [90],
                })
                .exactOptional(),
              attributesToHighlight: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description:
                    'Attributes to highlight.\nBy default, all searchable attributes are highlighted.\nUse `*` to highlight all attributes or use an empty array `[]` to turn off highlighting.\nAttribute names are case-sensitive\nWith highlighting, strings that match the search query are surrounded by HTML tags defined by `highlightPreTag` and `highlightPostTag`.\nYou can use this to visually highlight matching parts of a search query in your UI\nFor more information, see [Highlighting and snippeting](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/highlighting-snippeting/js).\n',
                  examples: [['author', 'title', 'conten', 'content']],
                })
                .exactOptional(),
              attributesToSnippet: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default([])
                .meta({
                  description:
                    'Attributes for which to enable snippets.\nAttribute names are case-sensitive\nSnippets provide additional context to matched words.\nIf you enable snippets, they include 10 words, including the matched word.\nThe matched word will also be wrapped by HTML tags for highlighting.\nYou can adjust the number of words with the following notation: `ATTRIBUTE:NUMBER`,\nwhere `NUMBER` is the number of words to be extracted.\n',
                  examples: [['content:80', 'description']],
                })
                .exactOptional(),
              highlightPreTag: HighlightPreTagSchema.exactOptional(),
              highlightPostTag: HighlightPostTagSchema.exactOptional(),
              snippetEllipsisText: SnippetEllipsisTextSchema.exactOptional(),
              restrictHighlightAndSnippetArrays: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Whether to restrict highlighting and snippeting to items that at least partially matched the search query.\nBy default, all items are highlighted and snippeted.\n',
                })
                .exactOptional(),
              hitsPerPage: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(1000),
                )
                .default(20)
                .meta({ description: 'Number of hits per page.' })
                .exactOptional(),
              minWordSizefor1Typo: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(4)
                .meta({
                  description:
                    'Minimum number of characters a word in the search query must contain to accept matches with [one typo](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                })
                .exactOptional(),
              minWordSizefor2Typos: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(8)
                .meta({
                  description:
                    'Minimum number of characters a word in the search query must contain to accept matches with [two typos](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/in-depth/configuring-typo-tolerance/#configure-word-size-threshold-for-typos).',
                })
                .exactOptional(),
              typoTolerance: z
                .union([
                  z
                    .stringbool()
                    .default(true)
                    .meta({
                      description:
                        'Whether typo tolerance is active. If true, matches with typos are included in the search results and rank after exact matches.',
                    }),
                  TypoToleranceEnumSchema,
                ])
                .meta({
                  description:
                    'Whether [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance) is enabled and how it is applied.\n\nIf typo tolerance is true, `min`, or `strict`, [word splitting and concatenation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/splitting-and-concatenation) are also active.\n',
                })
                .exactOptional(),
              allowTyposOnNumericTokens: z
                .stringbool()
                .default(true)
                .meta({
                  description:
                    'Whether to allow typos on numbers in the search query.\nTurn off this setting to reduce the number of irrelevant matches\nwhen searching in large sets of similar numbers.\n',
                })
                .exactOptional(),
              disableTypoToleranceOnAttributes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default([])
                .meta({
                  description:
                    'Attributes for which you want to turn off [typo tolerance](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance).\nAttribute names are case-sensitive\nReturning only exact matches can help when\n- [Searching in hyphenated attributes](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/typo-tolerance/how-to/how-to-search-in-hyphenated-attributes).\n- Reducing the number of matches when you have too many.\n  This can happen with attributes that are long blocks of text, such as product descriptions.\nConsider alternatives such as `disableTypoToleranceOnWords` or adding synonyms if your attributes have intentional unusual spellings that might look like typos.\n',
                  examples: [['sku']],
                })
                .exactOptional(),
              ignorePlurals: z
                .union([
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(SupportedLanguageSchema),
                    )
                    .meta({
                      description:
                        'ISO code for languages for which this feature should be active.\nThis overrides languages you set with `queryLanguages`.\n',
                    }),
                  BooleanStringSchema,
                  z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        "If true, `ignorePlurals` is active for all languages included in `queryLanguages`, or for all supported languages, if `queryLanguges` is empty.\nIf false, singulars, plurals, and other declensions won't be considered equivalent.\n",
                    }),
                ])
                .meta({
                  description:
                    'Treat singular, plurals, and other forms of declensions as equivalent.\nOnly use this feature for the languages used in your index.\n',
                  examples: [['ca', 'es']],
                })
                .exactOptional(),
              removeStopWords: z
                .union([
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(SupportedLanguageSchema),
                    )
                    .meta({
                      description:
                        'ISO code for languages for which stop words should be removed. This overrides languages you set in `queryLanguges`.',
                    }),
                  z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'If true, stop words are removed for all languages you included in `queryLanguages`, or for all supported languages, if `queryLanguages` is empty.\nIf false, stop words are not removed.\n',
                    }),
                ])
                .meta({
                  description:
                    'Removes stop words from the search query.\n\nStop words are common words like articles, conjunctions, prepositions, or pronouns that have little or no meaning on their own.\nIn English, "the", "a", or "and" are stop words.\n\nOnly use this feature for the languages used in your index.\n',
                  examples: [['ca', 'es']],
                })
                .exactOptional(),
              queryLanguages: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(SupportedLanguageSchema),
                )
                .default([])
                .meta({
                  description:
                    "Languages for language-specific query processing steps such as plurals, stop-word removal, and word-detection dictionaries.\nThis setting sets a default list of languages used by the `removeStopWords` and `ignorePlurals` settings.\nThis setting also sets a dictionary for word detection in the logogram-based [CJK](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/normalization/#normalization-for-logogram-based-languages-cjk) languages.\nTo support this, place the CJK language **first**.\n**Always specify a query language.**\nIf you don't specify an indexing language, the search engine uses all [supported languages](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages),\nor the languages you specified with the `ignorePlurals` or `removeStopWords` parameters.\nThis can lead to unexpected search results.\nFor more information, see [Language-specific configuration](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations).\n",
                  examples: [['es']],
                })
                .exactOptional(),
              decompoundQuery: z
                .stringbool()
                .default(true)
                .meta({
                  description:
                    "Whether to split compound words in the query into their building blocks.\nFor more information, see [Word segmentation](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/language-specific-configurations/#split-compound-words).\nWord segmentation is supported for these languages: German, Dutch, Finnish, Swedish, and Norwegian.\nDecompounding doesn't work for words with [non-spacing mark Unicode characters](https://www.charactercodes.net/category/non-spacing_mark).\nFor example, `Gartenstühle` won't be decompounded if the `ü` consists of `u` (U+0075) and `◌̈` (U+0308).\n",
                })
                .exactOptional(),
              enableRules: z
                .stringbool()
                .default(true)
                .meta({ description: 'Whether to enable rules.' })
                .exactOptional(),
              enablePersonalization: z
                .stringbool()
                .default(false)
                .meta({ description: 'Whether to enable Personalization.' })
                .exactOptional(),
              queryType: QueryTypeSchema.exactOptional(),
              removeWordsIfNoResults: RemoveWordsIfNoResultsSchema.exactOptional(),
              mode: ModeSchema.exactOptional(),
              semanticSearch: z
                .object({
                  eventSources: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .union([
                          z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                'Indices from which to collect click and conversion events.\n\nIf null, the current index and all its replicas are used.\n',
                            }),
                          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                        ])
                        .nullable(),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Settings for the semantic search part of NeuralSearch.\nOnly used when `mode` is `neuralSearch`.\n',
                })
                .exactOptional(),
              advancedSyntax: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Whether to support phrase matching and excluding words from search queries.\nUse the `advancedSyntaxFeatures` parameter to control which feature is supported.\n',
                })
                .exactOptional(),
              optionalWords: z
                .union([
                  z.string(),
                  z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .default([])
                    .meta({
                      description:
                        'List of [optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).',
                      examples: [['blue', 'iphone case']],
                    }),
                ])
                .meta({
                  description:
                    'Words that should be considered optional when found in the query.\n\nBy default, records must match all words in the search query to be included in the search results.\nAdding optional words can increase the number of search results by running an additional search query that doesn\'t include the optional words.\nFor example, if the search query is "action video" and "video" is optional,\nthe search engine runs two queries: one for "action video" and one for "action".\nRecords that match all words are ranked higher.\n\nFor a search query with 4 or more words **and** all its words are optional,\nthe number of matched words required for a record to be included in the search results increases for every 1,000 records:\n\n- If `optionalWords` has fewer than 10 words, the required number of matched words increases by 1:\n  results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 2 matched words.\n- If `optionalWords` has 10 or more words, the required number of matched words increases by the number of optional words divided by 5 (rounded down).\n  Example: with 18 optional words, results 1 to 1,000 require 1 matched word; results 1,001 to 2,000 need 4 matched words.\n\nFor more information, see [Optional words](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/empty-or-insufficient-results/#create-a-list-of-optional-words).\n',
                })
                .exactOptional(),
              disableExactOnAttributes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default([])
                .meta({
                  description:
                    'Searchable attributes for which you want to [turn off the Exact ranking criterion](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/override-search-engine-defaults/in-depth/adjust-exact-settings/#turn-off-exact-for-some-attributes).\nAttribute names are case-sensitive\nThis can be useful for attributes with long values, where the likelihood of an exact match is high,\nsuch as product descriptions.\nTurning off the Exact ranking criterion for these attributes favors exact matching on other attributes.\nThis reduces the impact of individual attributes with a lot of content on ranking.\n',
                  examples: [['description']],
                })
                .exactOptional(),
              exactOnSingleWordQuery: ExactOnSingleWordQuerySchema.exactOptional(),
              alternativesAsExact: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AlternativesAsExactSchema),
                )
                .default(['ignorePlurals', 'singleWordSynonym'])
                .meta({
                  description:
                    'Determine which plurals and synonyms should be considered an exact matches.\nBy default, Algolia treats singular and plural forms of a word, and single-word synonyms, as [exact](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#exact) matches when searching.\nFor example:\n- "swimsuit" and "swimsuits" are treated the same.\n- "swimsuit" and "swimwear" are treated the same (if they are [synonyms](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/#regular-synonyms)).\n- `ignorePlurals`.\n  Plurals and similar declensions added by the `ignorePlurals` setting are considered exact matches.\n- `singleWordSynonym`.\n  Single-word synonyms, such as "NY" = "NYC", are considered exact matches.\n- `multiWordsSynonym`.\n  Multi-word synonyms, such as "NY" = "New York", are considered exact matches.\n',
                })
                .exactOptional(),
              advancedSyntaxFeatures: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AdvancedSyntaxFeaturesSchema),
                )
                .default(['exactPhrase', 'excludeWords'])
                .meta({
                  description:
                    'Advanced search syntax features you want to support.\n- `exactPhrase`.\n  Phrases in quotes must match exactly.\n  For example, `sparkly blue "iPhone case"` only returns records with the exact string "iPhone case".\n- `excludeWords`.\n  Query words prefixed with a `-` must not occur in a record.\n  For example, `search -engine` matches records that contain "search" but not "engine".\nThis setting only has an effect if `advancedSyntax` is true.\n',
                })
                .exactOptional(),
              distinct: z
                .union([
                  z
                    .stringbool()
                    .meta({
                      description:
                        'Whether deduplication is turned on. If true, only one member of a group is shown in the search results.',
                    }),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0).max(4),
                    )
                    .default(0)
                    .meta({
                      description:
                        "Number of members of a group of records to include in the search results.\n\n- Don't use `distinct > 1` for records that might be [promoted by rules](https://www.algolia.com/doc/guides/managing-results/rules/merchandising-and-promoting/how-to/promote-hits).\n  The number of hits won't be correct and faceting won't work as expected.\n- With `distinct > 1`, the `hitsPerPage` parameter controls the number of returned groups.\n  For example, with `hitsPerPage: 10` and `distinct: 2`, up to 20 records are returned.\n  Likewise, the `nbHits` response attribute contains the number of returned groups.\n",
                    }),
                ])
                .meta({
                  description:
                    'Determines how many records of a group are included in the search results.\n\nRecords with the same value for the `attributeForDistinct` attribute are considered a group.\nThe `distinct` setting controls how many members of the group are returned.\nThis is useful for [deduplication and grouping](https://www.algolia.com/doc/guides/managing-results/refine-results/grouping/#deduplicate-results-with-distinct).\n\nThe `distinct` setting is ignored if `attributeForDistinct` is not set.\n',
                  examples: [1],
                })
                .exactOptional(),
              replaceSynonymsInHighlight: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Whether to replace a highlighted word with the matched synonym.\nBy default, the original words are highlighted even if a synonym matches.\nFor example, with `home` as a synonym for `house` and a search for `home`,\nrecords matching either "home" or "house" are included in the search results,\nand either "home" or "house" are highlighted\nWith `replaceSynonymsInHighlight` set to `true`, a search for `home` still matches the same records,\nbut all occurrences of "house" are replaced by "home" in the highlighted response.\n',
                })
                .exactOptional(),
              minProximity: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(7),
                )
                .default(1)
                .meta({
                  description:
                    'Minimum proximity score for two matching words.\nThis adjusts the [Proximity ranking criterion](https://www.algolia.com/doc/guides/managing-results/relevance-overview/in-depth/ranking-criteria/#proximity)\nby equally scoring matches that are farther apart\nFor example, if `minProximity` is 2, neighboring matches and matches with one word between them would have the same score.\n',
                })
                .exactOptional(),
              responseFields: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .default(['*'])
                .meta({
                  description:
                    "Properties to include in the API response of search and browse requests.\nBy default, all response properties are included.\nTo reduce the response size, you can select which properties should be included\nAn empty list may lead to an empty API response (except properties you can't exclude)\nYou can't exclude these properties:\n`message`, `warning`, `cursor`, `abTestVariantID`,\nor any property added by setting `getRankingInfo` to true\nYour search depends on the `hits` field. If you omit this field, searches won't return any results.\nYour UI might also depend on other properties, for example, for pagination.\nBefore restricting the response size, check the impact on your search experience.\n",
                })
                .exactOptional(),
              maxValuesPerFacet: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().max(1000),
                )
                .default(100)
                .meta({ description: 'Maximum number of facet values to return for each facet.' })
                .exactOptional(),
              sortFacetValuesBy: SortFacetValuesBySchema.exactOptional(),
              attributeCriteriaComputedByMinProximity: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Whether the best matching attribute should be determined by minimum proximity.\nThis setting only affects ranking if the Attribute ranking criterion comes before Proximity in the `ranking` setting.\nIf true, the best matching attribute is selected based on the minimum proximity of multiple matches.\nOtherwise, the best matching attribute is determined by the order in the `searchableAttributes` setting.\n\nPrefer `attributeCriteriaComputedBy`, which expresses the same two behaviors and adds the `sum` strategy.\nIf you set both, `attributeCriteriaComputedBy` takes precedence.\n',
                })
                .exactOptional(),
              attributeCriteriaComputedBy: AttributeCriteriaComputedBySchema.exactOptional(),
              renderingContent: z
                .strictObject({
                  facetOrdering: z
                    .strictObject({
                      facets: z
                        .strictObject({
                          order: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Order of facet names.' })
                        .exactOptional(),
                      values: z
                        .record(
                          z.string(),
                          z.strictObject({
                            order: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .meta({
                                description:
                                  'Explicit order of facets or facet values.\n\nThis setting lets you always show specific facets or facet values at the top of the list.\n',
                              })
                              .exactOptional(),
                            sortRemainingBy: SortRemainingBySchema.exactOptional(),
                            hide: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .meta({ description: 'Hide facet values.' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Order of facet values. One object for each facet.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Order of facet names and facet values in your UI.' })
                    .exactOptional(),
                  redirect: RedirectURLSchema.exactOptional(),
                  widgets: z
                    .strictObject({
                      banners: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .strictObject({
                                image: z
                                  .strictObject({
                                    urls: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(BannerImageUrlSchema),
                                      )
                                      .exactOptional(),
                                    title: z.string().exactOptional(),
                                  })
                                  .meta({ description: 'Image to show inside a banner.' })
                                  .exactOptional(),
                                link: BannerLinkSchema.exactOptional(),
                              })
                              .meta({
                                description: 'Banner with image and link to redirect users.',
                              }),
                          ),
                        )
                        .meta({
                          description:
                            'Banners defined in the Merchandising Studio for a given search.',
                        })
                        .exactOptional(),
                      resultCard: z
                        .strictObject({
                          enabled: z
                            .stringbool()
                            .meta({
                              description:
                                'Whether to show the Result Card for the current search.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Agent Studio Result Card to display for a given search.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Widgets returned from any rules that are applied to the current search.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Extra data that can be used in the search UI.\n\nYou can use this to control aspects of your search UI, such as the order of facet names and values\nwithout changing your frontend code.\n',
                })
                .exactOptional(),
              enableReRanking: z
                .stringbool()
                .default(true)
                .meta({
                  description:
                    'Whether this search will use [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking).\nThis setting only has an effect if you activated Dynamic Re-Ranking for this index in the Algolia dashboard.\n',
                })
                .exactOptional(),
              reRankingApplyFilter: z
                .union([
                  z
                    .union([
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ReRankingApplyFilterSchema),
                      ),
                      z.string(),
                    ])
                    .meta({
                      description:
                        'Restrict [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) to records that match these filters.\n',
                    }),
                  z.preprocess((val) => (val === 'null' ? null : val), z.null()),
                ])
                .exactOptional(),
            }),
          ),
          z.strictObject({
            allowReRankingOnPersonalization: z
              .stringbool()
              .default(false)
              .meta({
                description:
                  "Whether [Dynamic Re-Ranking](https://www.algolia.com/doc/guides/algolia-ai/re-ranking) runs concurrently with Personalization.\n\nDynamic Re-Ranking isn't applied when `distinct` > 1, even if `allowReRankingOnPersonalization` is `true`.\n",
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Each parameter value, including the `query` must not be larger than 512 bytes.',
        })
        .exactOptional(),
      filters: z
        .string()
        .meta({
          description:
            'Filters that apply to every search made with the secured API key.\nExtra filters added at search time will be combined with `AND`.\nFor example, if you set `group:admin` as fixed filter on your generated API key,\nand add `groups:visitors` to the search query, the complete set of filters will be `group:admin AND groups:visitors`.\n',
        })
        .exactOptional(),
      validUntil: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({
          description:
            'Timestamp when the secured API key expires, measured in seconds since the Unix epoch.',
        })
        .exactOptional(),
      restrictIndices: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        })
        .exactOptional(),
      restrictSources: z
        .string()
        .meta({
          description:
            'IP network that are allowed to use this key.\n\nYou can only add a single source, but you can provide a range of IP addresses.\nUse this to protect against API key leaking and reuse.\n',
          examples: ['192.168.1.0/24'],
        })
        .exactOptional(),
      userToken: z
        .string()
        .meta({
          description:
            'Pseudonymous user identifier to restrict usage of this API key to specific users.\n\nBy default, rate limits are set based on IP addresses. This can be an issue if many users search from the same IP address.\nTo avoid this, add a user token to each generated API key.\n',
        })
        .exactOptional(),
    }),
  }),
  response: z.string(),
})

export const getAccountCopyIndexHandler = defineHandler({
  query: z.object({
    sourceIndexName: z.string(),
    destinationAppID: z.string(),
    destinationApiKey: z.string(),
    destinationIndexName: z.string(),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1000)
      .exactOptional(),
  }),
})

export const getReplaceAllObjectsHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    objects: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.object({})),
    ),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1000)
      .exactOptional(),
    scopes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ScopeTypeSchema),
      )
      .exactOptional(),
  }),
  response: ReplaceAllObjectsResponseSchema,
})

export const getReplaceAllObjectsWithTransformationHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    objects: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.object({})),
    ),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1000)
      .exactOptional(),
    scopes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ScopeTypeSchema),
      )
      .exactOptional(),
  }),
  response: ReplaceAllObjectsWithTransformationResponseSchema,
})

export const getChunkedBatchHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    objects: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.object({})),
    ),
    action: ActionSchema.exactOptional(),
    waitForTasks: z.stringbool().exactOptional(),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(BatchResponseSchema),
})

export const getSaveObjectsHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    objects: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.object({})),
    ),
    waitForTasks: z.stringbool().default(false).exactOptional(),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1000)
      .exactOptional(),
    requestOptions: z.object({}).exactOptional(),
  }),
  response: z.array(BatchResponseSchema),
})

export const getSaveObjectsWithTransformationHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    objects: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.object({})),
    ),
    waitForTasks: z.stringbool().default(false).exactOptional(),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1000)
      .exactOptional(),
    requestOptions: z.object({}).exactOptional(),
  }),
  response: z.array(WatchResponseSchema),
})

export const postDeleteObjectsHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    objectIDs: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    waitForTasks: z.stringbool().exactOptional(),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    requestOptions: z.object({}).exactOptional(),
  }),
  response: z.array(BatchResponseSchema),
})

export const postPartialUpdateObjectsHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    objects: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.object({})),
    ),
    createIfNotExists: z.stringbool().default(false).exactOptional(),
    waitForTasks: z.stringbool().default(false).exactOptional(),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1000)
      .exactOptional(),
    requestOptions: z.object({}).exactOptional(),
  }),
  response: z.array(BatchResponseSchema),
})

export const postPartialUpdateObjectsWithTransformationHandler = defineHandler({
  query: z.object({
    indexName: z.string(),
    objects: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.object({})),
    ),
    createIfNotExists: z.stringbool().default(false).exactOptional(),
    waitForTasks: z.stringbool().default(false).exactOptional(),
    batchSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1000)
      .exactOptional(),
    requestOptions: z.object({}).exactOptional(),
  }),
  response: z.array(WatchResponseSchema),
})

export const getIndexExistsHandler = defineHandler({
  query: z.object({ indexName: z.string() }),
  response: z.boolean(),
})

export const getSetClientApiKeyHandler = defineHandler({ query: z.object({ apiKey: z.string() }) })
