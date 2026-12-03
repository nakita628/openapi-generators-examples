import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BasicErrorModelSchema,
  DestinationTypeSchema,
  IataCodeSchema,
  TopXSchema,
  WebURLSchema,
} from '../components'

export const taxonomyHandler = new Hono()
  .post(
    '/taxonomy/attractions',
    describeRoute({
      description:
        "Get attractions\n- Retrieves a list of attractions (things like the Eiffel Tower or Empire State Building) and their associated unique numeric identifiers\n- The attraction's identifier (`seoId`) can be used as a means of searching for available products; for example, in the [/search/products](#operation/searchProducts) service.\n",
      operationId: 'taxonomyAttractions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/taxonomy-attractions-example' } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BasicErrorModelSchema
                    const M1 = Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            attractionCity: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  '**name** of the city in which the attraction is located',
                              }),
                            ),
                            attractionLatitude: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: "**latitude component** of the attraction's location",
                              }),
                            ),
                            attractionLongitude: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: "**longitude component** of the attraction's location",
                              }),
                            ),
                            attractionState: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  '**name** of the state in which the attraction is located',
                              }),
                            ),
                            attractionStreetAddress: Schema.optionalKey(
                              Schema.String.annotate({
                                description: '**street address** of the attraction',
                              }),
                            ),
                            destinationId: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '**unique numeric identifier** of the the destination associated with the attraction',
                              }),
                            ),
                            pageUrlName: Schema.optionalKey(
                              Schema.String.annotate({
                                description: '**URL-formatted title** of the attraction page',
                              }),
                            ),
                            photoCount: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '**number** of user photos published for the attraction',
                              }),
                            ),
                            primaryDestinationId: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  "**unique numeric identifier** of the attraction's primary destination",
                              }),
                            ),
                            primaryDestinationName: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "**natural-language name** of the attraction's primary destination",
                              }),
                            ),
                            primaryDestinationUrlName: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  '**URL-formatted name** of the destination associated with *this* attraction',
                              }),
                            ),
                            productCount: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '**number** of products associated with the attraction',
                              }),
                            ),
                            publishedDate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  '**conventionally-formatted date** on which the attraction was listed',
                              }),
                            ),
                            rating: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: '**average user rating** of the attraction',
                              }),
                            ),
                            seoId: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
                              }),
                            ),
                            sortOrder: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '**sort order** of *this* listing',
                              }),
                            ),
                            thumbnailHiResURL: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "**URL** for the attraction's high-resolution thumbnail image",
                              }),
                            ),
                            thumbnailURL: Schema.optionalKey(
                              Schema.String.annotate({
                                description: "**URL** the attraction's thumbnail image",
                              }),
                            ),
                            title: Schema.optionalKey(
                              Schema.String.annotate({
                                description: '**natural-language title** of the attraction',
                              }),
                            ),
                            webURL: Schema.optionalKey(WebURLSchema),
                          }),
                        ).annotate({ description: '**array** of attraction objects' }),
                      ),
                    })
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/taxonomy/attractions',
      tags: ['Taxonomy services'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of the destination in which to search for attractions',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Literals([
              'SEO_PUBLISHED_DATE_D',
              'SEO_PUBLISHED_DATE_A',
              'SEO_REVIEW_AVG_RATING_D',
              'SEO_REVIEW_AVG_RATING_A',
              'SEO_ALPHABETICAL',
            ]).annotate({
              description:
                '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
            }),
          ),
          topX: Schema.optionalKey(TopXSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/categories',
    describeRoute({
      description:
        'Get all product categories\n- Retrieves a list of product categories for a destination that can be used as a means of filtering when searching for products using the [/search/products](/#operation/searchProducts) service\n- This service can be used to get a list of all categories and subcategories for a destination by including its `destId`, or you can omit the `destId` to get a list of all categories and subcategories\n- **Note:** If no `destId` is passed, `productCount` and `thumbnailURL` will be `null` as they are destination-specific fields\n',
      operationId: 'taxonomyCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/taxonomy-categories-example' } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BasicErrorModelSchema
                    const M1 = Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            groupName: Schema.optionalKey(
                              Schema.String.annotate({
                                description: '**natural-language name** of *this* product category',
                                jsonSchemaExamples: ['Air, Helicopter and Balloon Tours'],
                              }),
                            ),
                            groupUrlName: Schema.optionalKey(
                              Schema.String.annotate({
                                description: '**URL-formatted name** of *this* product category',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '**unique numeric identifier** for the category',
                                jsonSchemaExamples: [1],
                              }),
                            ),
                            productCount: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
                                jsonSchemaExamples: [47],
                              }),
                            ),
                            subcategories: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  categoryId: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        '**unique numeric identifier** of *this* product category',
                                      jsonSchemaExamples: [1],
                                    }),
                                  ),
                                  sortorder: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        '**sort order** (suggested) of the subcategory within the category',
                                      jsonSchemaExamples: [1],
                                    }),
                                  ),
                                  subCategoryUrlName: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '**URL-formatted name** of *this* product subcategory',
                                    }),
                                  ),
                                  subcategoryId: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        '**unique numeric identifier** of *this* product subcategory',
                                      jsonSchemaExamples: [1],
                                    }),
                                  ),
                                  subcategoryName: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '**natural-language name** of *this* product subcategory',
                                      jsonSchemaExamples: ['Air Tours'],
                                    }),
                                  ),
                                }),
                              ).annotate({ description: '**array** of subcategory objects' }),
                            ),
                            thumbnailURL: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
                                jsonSchemaExamples: [
                                  'http://cache.graphicslib.viator.com/graphicslib-prelive/thumbs154x109/2280/SITours/grand-canyon-all-american-helicopter-tour-in-las-vegas-115053.jpg',
                                ],
                              }),
                            ),
                          }),
                        ).annotate({ description: '**array** of category data objects' }),
                      ),
                    })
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/taxonomy/categories',
      tags: ['Taxonomy services'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destId: Schema.optionalKey(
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/destinations',
    describeRoute({
      description:
        'Get details of all destinations supported by this API\n- Retrieves all the country taxonomy/city nodes as a flat list\n- Returns a complete list of Viator destinations, including destination names and parent identifiers\n- Used to provide navigation through drill down lists or combo boxes\n',
      operationId: 'taxonomyDestinations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/taxonomy-destinations-example' } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BasicErrorModelSchema
                    const M1 = Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            defaultCurrencyCode: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  '**currency code** for the currency in which pricing is displayed',
                              }),
                            ),
                            destinationId: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
                              }),
                            ),
                            destinationName: Schema.optionalKey(
                              Schema.String.annotate({
                                description: '**natural-language name** of the destination',
                              }),
                            ),
                            destinationType: Schema.optionalKey(DestinationTypeSchema),
                            destinationUrlName: Schema.optionalKey(
                              Schema.String.annotate({ description: 'ignore - (Viator only)' }),
                            ),
                            iataCode: Schema.optionalKey(IataCodeSchema),
                            latitude: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  "**latitude component** of the destination's geolocation",
                              }),
                            ),
                            longitude: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  "**longitude component** of the destination's geolocation",
                              }),
                            ),
                            lookupId: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
                              }),
                            ),
                            parentId: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  "**unique numeric identifier** of the destination's parent destination",
                              }),
                            ),
                            selectable: Schema.optionalKey(
                              Schema.Boolean.annotate({ description: 'ignore - (Viator only)' }),
                            ),
                            sortOrder: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '**sort order** for this response',
                              }),
                            ),
                            timeZone: Schema.optionalKey(
                              Schema.String.annotate({
                                description: '**time zone** of the destination',
                              }),
                            ),
                          }),
                        ).annotate({ description: '**array** of destination objects' }),
                      ),
                    })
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: '/taxonomy/destinations',
      tags: ['Taxonomy services'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
