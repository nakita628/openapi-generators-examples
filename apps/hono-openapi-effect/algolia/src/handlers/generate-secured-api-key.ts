import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FiltersSchema,
  FacetFiltersSchema,
  OptionalFiltersSchema,
  NumericFiltersSchema,
  TagFiltersSchema,
  AroundRadiusAllSchema,
  SupportedLanguageSchema,
  UserTokenSchema,
  TypoToleranceEnumSchema,
  BooleanStringSchema,
  AlternativesAsExactSchema,
  AdvancedSyntaxFeaturesSchema,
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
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
                        maxValuesPerFacet: Schema.String.check(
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
                        attributeCriteriaComputedBy: Schema.Literals([
                          'minProximity',
                          'best',
                          'sum',
                        ])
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
                                    description:
                                      'Order of facet names and facet values in your UI.',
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
  ),
  (c) => { throw new Error('Not implemented') },
)
