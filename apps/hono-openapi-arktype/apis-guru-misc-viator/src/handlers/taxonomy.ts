import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(
                      type({
                        'attractionCity?': type('string').describe(
                          '**name** of the city in which the attraction is located',
                        ),
                        'attractionLatitude?': type('number').describe(
                          "**latitude component** of the attraction's location",
                        ),
                        'attractionLongitude?': type('number').describe(
                          "**longitude component** of the attraction's location",
                        ),
                        'attractionState?': type('string').describe(
                          '**name** of the state in which the attraction is located',
                        ),
                        'attractionStreetAddress?': type('string').describe(
                          '**street address** of the attraction',
                        ),
                        'destinationId?': type('number.integer').describe(
                          '**unique numeric identifier** of the the destination associated with the attraction',
                        ),
                        'pageUrlName?': type('string').describe(
                          '**URL-formatted title** of the attraction page',
                        ),
                        'photoCount?': type('number.integer').describe(
                          '**number** of user photos published for the attraction',
                        ),
                        'primaryDestinationId?': type('number.integer').describe(
                          "**unique numeric identifier** of the attraction's primary destination",
                        ),
                        'primaryDestinationName?': type('string').describe(
                          "**natural-language name** of the attraction's primary destination",
                        ),
                        'primaryDestinationUrlName?': type('string').describe(
                          '**URL-formatted name** of the destination associated with *this* attraction',
                        ),
                        'productCount?': type('number.integer').describe(
                          '**number** of products associated with the attraction',
                        ),
                        'publishedDate?': type('string').describe(
                          '**conventionally-formatted date** on which the attraction was listed',
                        ),
                        'rating?': type('number').describe(
                          '**average user rating** of the attraction',
                        ),
                        'seoId?': type('number.integer').describe(
                          '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
                        ),
                        'sortOrder?': type('number.integer').describe(
                          '**sort order** of *this* listing',
                        ),
                        'thumbnailHiResURL?': type('string').describe(
                          "**URL** for the attraction's high-resolution thumbnail image",
                        ),
                        'thumbnailURL?': type('string').describe(
                          "**URL** the attraction's thumbnail image",
                        ),
                        'title?': type('string').describe(
                          '**natural-language title** of the attraction',
                        ),
                        'webURL?': WebURLSchema,
                      }),
                    )
                      .array()
                      .describe('**array** of attraction objects'),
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
    validator('header', type({ 'accept-language': 'string' })),
    validator(
      'json',
      type({
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination in which to search for attractions',
        ),
        'sortOrder?': type(
          "'SEO_PUBLISHED_DATE_D' | 'SEO_PUBLISHED_DATE_A' | 'SEO_REVIEW_AVG_RATING_D' | 'SEO_REVIEW_AVG_RATING_A' | 'SEO_ALPHABETICAL'",
        ).describe(
          '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
        ),
        'topX?': TopXSchema,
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
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(
                      type({
                        'groupName?': type('string').describe(
                          '**natural-language name** of *this* product category',
                        ),
                        'groupUrlName?': type('string').describe(
                          '**URL-formatted name** of *this* product category',
                        ),
                        'id?': type('number.integer').describe(
                          '**unique numeric identifier** for the category',
                        ),
                        'productCount?': type('number.integer').describe(
                          '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
                        ),
                        'subcategories?': type(
                          type({
                            'categoryId?': type('number.integer').describe(
                              '**unique numeric identifier** of *this* product category',
                            ),
                            'sortorder?': type('number.integer').describe(
                              '**sort order** (suggested) of the subcategory within the category',
                            ),
                            'subCategoryUrlName?': type('string').describe(
                              '**URL-formatted name** of *this* product subcategory',
                            ),
                            'subcategoryId?': type('number.integer').describe(
                              '**unique numeric identifier** of *this* product subcategory',
                            ),
                            'subcategoryName?': type('string').describe(
                              '**natural-language name** of *this* product subcategory',
                            ),
                          }),
                        )
                          .array()
                          .describe('**array** of subcategory objects'),
                        'thumbnailURL?': type('string').describe(
                          "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
                        ),
                      }),
                    )
                      .array()
                      .describe('**array** of category data objects'),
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
      type({
        'destId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'accept-language': 'string' })),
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
                type(BasicErrorModelSchema).and(
                  type({
                    'data?': type(
                      type({
                        'defaultCurrencyCode?': type('string').describe(
                          '**currency code** for the currency in which pricing is displayed',
                        ),
                        'destinationId?': type('number.integer').describe(
                          '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
                        ),
                        'destinationName?': type('string').describe(
                          '**natural-language name** of the destination',
                        ),
                        'destinationType?': DestinationTypeSchema,
                        'destinationUrlName?': type('string').describe('ignore - (Viator only)'),
                        'iataCode?': IataCodeSchema,
                        'latitude?': type('number').describe(
                          "**latitude component** of the destination's geolocation",
                        ),
                        'longitude?': type('number').describe(
                          "**longitude component** of the destination's geolocation",
                        ),
                        'lookupId?': type('string').describe(
                          "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
                        ),
                        'parentId?': type('number.integer').describe(
                          "**unique numeric identifier** of the destination's parent destination",
                        ),
                        'selectable?': type('boolean').describe('ignore - (Viator only)'),
                        'sortOrder?': type('number.integer').describe(
                          '**sort order** for this response',
                        ),
                        'timeZone?': type('string').describe('**time zone** of the destination'),
                      }),
                    )
                      .array()
                      .describe('**array** of destination objects'),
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
    validator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
