import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SearchParamsQuerySchema,
  SimilarQuerySchema,
  FiltersSchema,
  FacetFiltersSchema,
  OptionalFiltersSchema,
  NumericFiltersSchema,
  TagFiltersSchema,
  AroundLatLngSchema,
  AroundRadiusAllSchema,
  SupportedLanguageSchema,
  UserTokenSchema,
  HighlightPreTagSchema,
  HighlightPostTagSchema,
  SnippetEllipsisTextSchema,
  TypoToleranceEnumSchema,
  BooleanStringSchema,
  QueryTypeSchema,
  RemoveWordsIfNoResultsSchema,
  ModeSchema,
  ExactOnSingleWordQuerySchema,
  AlternativesAsExactSchema,
  AdvancedSyntaxFeaturesSchema,
  SortFacetValuesBySchema,
  AttributeCriteriaComputedBySchema,
  SortRemainingBySchema,
  RedirectURLSchema,
  BannerImageUrlSchema,
  BannerLinkSchema,
  ReRankingApplyFilterSchema,
  IndexNotFoundResponse,
} from '../components'

export const generateSecuredApiKeyHandler = new Hono().get(
  '/generateSecuredApiKey',
  describeRoute({
    tags: ['search'],
    operationId: 'generateSecuredApiKey',
    summary: 'Create secured API keys',
    description:
      "Generates a secured API key without any requests to Algolia's servers.\n\nSecured API keys are API keys that you generate on your server without any API request to Algolia.\nUse secured API keys when you can't update client-side code, such as in mobile apps,\nor when you need to restrict access to part of an index for each user.\n\nWhen users start searching, your app requests a short-lived secured API key from your server instead of using the Search API key.\nYour server uses this method to generate the secured API key with restrictions such as filters, index access restrictions,\nor expiration times, and returns it to your app. The API key gets longer as you add restrictions.\n\nYou can't create secured API keys from other secured API keys or from your Admin API key.\nThe generated API key can have the same restrictions as the parent API key, or be more restrictive.\n",
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(z.string()) } },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    z.object({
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .default(0)
                    .meta({ description: 'Page of search results to retrieve.' })
                    .exactOptional(),
                  offset: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'Position of the first hit to retrieve.' })
                    .exactOptional(),
                  length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0).max(1000),
                    )
                    .meta({
                      description:
                        'Number of hits to retrieve (used in combination with `offset`).',
                    })
                    .exactOptional(),
                  aroundLatLng: AroundLatLngSchema.exactOptional(),
                  aroundLatLngViaIP: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        "Whether to obtain the coordinates from the request's IP address.",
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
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
                          .meta({
                            description: 'Order of facet values. One object for each facet.',
                          })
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
  ),
  (c) => { throw new Error('Not implemented') },
)
