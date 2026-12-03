import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(
                        z.object({
                          attractionCity: z
                            .string()
                            .meta({
                              description:
                                '**name** of the city in which the attraction is located',
                            })
                            .exactOptional(),
                          attractionLatitude: z
                            .number()
                            .meta({
                              description: "**latitude component** of the attraction's location",
                            })
                            .exactOptional(),
                          attractionLongitude: z
                            .number()
                            .meta({
                              description: "**longitude component** of the attraction's location",
                            })
                            .exactOptional(),
                          attractionState: z
                            .string()
                            .meta({
                              description:
                                '**name** of the state in which the attraction is located',
                            })
                            .exactOptional(),
                          attractionStreetAddress: z
                            .string()
                            .meta({ description: '**street address** of the attraction' })
                            .exactOptional(),
                          destinationId: z
                            .int()
                            .meta({
                              description:
                                '**unique numeric identifier** of the the destination associated with the attraction',
                            })
                            .exactOptional(),
                          pageUrlName: z
                            .string()
                            .meta({ description: '**URL-formatted title** of the attraction page' })
                            .exactOptional(),
                          photoCount: z
                            .int()
                            .meta({
                              description: '**number** of user photos published for the attraction',
                            })
                            .exactOptional(),
                          primaryDestinationId: z
                            .int()
                            .meta({
                              description:
                                "**unique numeric identifier** of the attraction's primary destination",
                            })
                            .exactOptional(),
                          primaryDestinationName: z
                            .string()
                            .meta({
                              description:
                                "**natural-language name** of the attraction's primary destination",
                            })
                            .exactOptional(),
                          primaryDestinationUrlName: z
                            .string()
                            .meta({
                              description:
                                '**URL-formatted name** of the destination associated with *this* attraction',
                            })
                            .exactOptional(),
                          productCount: z
                            .int()
                            .meta({
                              description: '**number** of products associated with the attraction',
                            })
                            .exactOptional(),
                          publishedDate: z
                            .string()
                            .meta({
                              description:
                                '**conventionally-formatted date** on which the attraction was listed',
                            })
                            .exactOptional(),
                          rating: z
                            .number()
                            .meta({ description: '**average user rating** of the attraction' })
                            .exactOptional(),
                          seoId: z
                            .int()
                            .meta({
                              description:
                                '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
                            })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({ description: '**sort order** of *this* listing' })
                            .exactOptional(),
                          thumbnailHiResURL: z
                            .string()
                            .meta({
                              description:
                                "**URL** for the attraction's high-resolution thumbnail image",
                            })
                            .exactOptional(),
                          thumbnailURL: z
                            .string()
                            .meta({ description: "**URL** the attraction's thumbnail image" })
                            .exactOptional(),
                          title: z
                            .string()
                            .meta({ description: '**natural-language title** of the attraction' })
                            .exactOptional(),
                          webURL: WebURLSchema.exactOptional(),
                        }),
                      )
                      .meta({ description: '**array** of attraction objects' })
                      .exactOptional(),
                  }),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    validator(
      'json',
      z.object({
        destId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of the destination in which to search for attractions',
          })
          .exactOptional(),
        sortOrder: z
          .enum([
            'SEO_PUBLISHED_DATE_D',
            'SEO_PUBLISHED_DATE_A',
            'SEO_REVIEW_AVG_RATING_D',
            'SEO_REVIEW_AVG_RATING_A',
            'SEO_ALPHABETICAL',
          ])
          .meta({
            description:
              '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
          })
          .exactOptional(),
        topX: TopXSchema.exactOptional(),
      }),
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(
                        z.object({
                          groupName: z
                            .string()
                            .meta({
                              description: '**natural-language name** of *this* product category',
                              examples: ['Air, Helicopter and Balloon Tours'],
                            })
                            .exactOptional(),
                          groupUrlName: z
                            .string()
                            .meta({
                              description: '**URL-formatted name** of *this* product category',
                            })
                            .exactOptional(),
                          id: z
                            .int()
                            .meta({
                              description: '**unique numeric identifier** for the category',
                              examples: [1],
                            })
                            .exactOptional(),
                          productCount: z
                            .int()
                            .meta({
                              description:
                                '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
                              examples: [47],
                            })
                            .exactOptional(),
                          subcategories: z
                            .array(
                              z.object({
                                categoryId: z
                                  .int()
                                  .meta({
                                    description:
                                      '**unique numeric identifier** of *this* product category',
                                    examples: [1],
                                  })
                                  .exactOptional(),
                                sortorder: z
                                  .int()
                                  .meta({
                                    description:
                                      '**sort order** (suggested) of the subcategory within the category',
                                    examples: [1],
                                  })
                                  .exactOptional(),
                                subCategoryUrlName: z
                                  .string()
                                  .meta({
                                    description:
                                      '**URL-formatted name** of *this* product subcategory',
                                  })
                                  .exactOptional(),
                                subcategoryId: z
                                  .int()
                                  .meta({
                                    description:
                                      '**unique numeric identifier** of *this* product subcategory',
                                    examples: [1],
                                  })
                                  .exactOptional(),
                                subcategoryName: z
                                  .string()
                                  .meta({
                                    description:
                                      '**natural-language name** of *this* product subcategory',
                                    examples: ['Air Tours'],
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: '**array** of subcategory objects' })
                            .exactOptional(),
                          thumbnailURL: z
                            .string()
                            .meta({
                              description:
                                "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
                              examples: [
                                'http://cache.graphicslib.viator.com/graphicslib-prelive/thumbs154x109/2280/SITours/grand-canyon-all-american-helicopter-tour-in-las-vegas-115053.jpg',
                              ],
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: '**array** of category data objects' })
                      .exactOptional(),
                  }),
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
      z.object({
        destId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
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
                z.intersection(
                  BasicErrorModelSchema,
                  z.object({
                    data: z
                      .array(
                        z.object({
                          defaultCurrencyCode: z
                            .string()
                            .meta({
                              description:
                                '**currency code** for the currency in which pricing is displayed',
                            })
                            .exactOptional(),
                          destinationId: z
                            .int()
                            .meta({
                              description:
                                '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
                            })
                            .exactOptional(),
                          destinationName: z
                            .string()
                            .meta({ description: '**natural-language name** of the destination' })
                            .exactOptional(),
                          destinationType: DestinationTypeSchema.exactOptional(),
                          destinationUrlName: z
                            .string()
                            .meta({ description: 'ignore - (Viator only)' })
                            .exactOptional(),
                          iataCode: IataCodeSchema.exactOptional(),
                          latitude: z
                            .number()
                            .meta({
                              description:
                                "**latitude component** of the destination's geolocation",
                            })
                            .exactOptional(),
                          longitude: z
                            .number()
                            .meta({
                              description:
                                "**longitude component** of the destination's geolocation",
                            })
                            .exactOptional(),
                          lookupId: z
                            .string()
                            .meta({
                              description:
                                "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
                            })
                            .exactOptional(),
                          parentId: z
                            .int()
                            .meta({
                              description:
                                "**unique numeric identifier** of the destination's parent destination",
                            })
                            .exactOptional(),
                          selectable: z
                            .boolean()
                            .meta({ description: 'ignore - (Viator only)' })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({ description: '**sort order** for this response' })
                            .exactOptional(),
                          timeZone: z
                            .string()
                            .meta({ description: '**time zone** of the destination' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: '**array** of destination objects' })
                      .exactOptional(),
                  }),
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
    validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
