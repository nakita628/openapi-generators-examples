import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              attractionCity: v.pipe(
                                v.string(),
                                v.description(
                                  '**name** of the city in which the attraction is located',
                                ),
                              ),
                              attractionLatitude: v.pipe(
                                v.number(),
                                v.description(
                                  "**latitude component** of the attraction's location",
                                ),
                              ),
                              attractionLongitude: v.pipe(
                                v.number(),
                                v.description(
                                  "**longitude component** of the attraction's location",
                                ),
                              ),
                              attractionState: v.pipe(
                                v.string(),
                                v.description(
                                  '**name** of the state in which the attraction is located',
                                ),
                              ),
                              attractionStreetAddress: v.pipe(
                                v.string(),
                                v.description('**street address** of the attraction'),
                              ),
                              destinationId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**unique numeric identifier** of the the destination associated with the attraction',
                                ),
                              ),
                              pageUrlName: v.pipe(
                                v.string(),
                                v.description('**URL-formatted title** of the attraction page'),
                              ),
                              photoCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**number** of user photos published for the attraction',
                                ),
                              ),
                              primaryDestinationId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  "**unique numeric identifier** of the attraction's primary destination",
                                ),
                              ),
                              primaryDestinationName: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language name** of the attraction's primary destination",
                                ),
                              ),
                              primaryDestinationUrlName: v.pipe(
                                v.string(),
                                v.description(
                                  '**URL-formatted name** of the destination associated with *this* attraction',
                                ),
                              ),
                              productCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**number** of products associated with the attraction',
                                ),
                              ),
                              publishedDate: v.pipe(
                                v.string(),
                                v.description(
                                  '**conventionally-formatted date** on which the attraction was listed',
                                ),
                              ),
                              rating: v.pipe(
                                v.number(),
                                v.description('**average user rating** of the attraction'),
                              ),
                              seoId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
                                ),
                              ),
                              sortOrder: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('**sort order** of *this* listing'),
                              ),
                              thumbnailHiResURL: v.pipe(
                                v.string(),
                                v.description(
                                  "**URL** for the attraction's high-resolution thumbnail image",
                                ),
                              ),
                              thumbnailURL: v.pipe(
                                v.string(),
                                v.description("**URL** the attraction's thumbnail image"),
                              ),
                              title: v.pipe(
                                v.string(),
                                v.description('**natural-language title** of the attraction'),
                              ),
                              webURL: WebURLSchema,
                            }),
                          ),
                        ),
                        v.description('**array** of attraction objects'),
                      ),
                    }),
                  ),
                ]),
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
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination in which to search for attractions',
            ),
          ),
          sortOrder: v.pipe(
            v.picklist([
              'SEO_PUBLISHED_DATE_D',
              'SEO_PUBLISHED_DATE_A',
              'SEO_REVIEW_AVG_RATING_D',
              'SEO_REVIEW_AVG_RATING_A',
              'SEO_ALPHABETICAL',
            ]),
            v.description(
              '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
            ),
          ),
          topX: TopXSchema,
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              groupName: v.pipe(
                                v.string(),
                                v.description(
                                  '**natural-language name** of *this* product category',
                                ),
                                v.metadata({ examples: ['Air, Helicopter and Balloon Tours'] }),
                              ),
                              groupUrlName: v.pipe(
                                v.string(),
                                v.description('**URL-formatted name** of *this* product category'),
                              ),
                              id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('**unique numeric identifier** for the category'),
                                v.metadata({ examples: [1] }),
                              ),
                              productCount: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
                                ),
                                v.metadata({ examples: [47] }),
                              ),
                              subcategories: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      categoryId: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          '**unique numeric identifier** of *this* product category',
                                        ),
                                        v.metadata({ examples: [1] }),
                                      ),
                                      sortorder: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          '**sort order** (suggested) of the subcategory within the category',
                                        ),
                                        v.metadata({ examples: [1] }),
                                      ),
                                      subCategoryUrlName: v.pipe(
                                        v.string(),
                                        v.description(
                                          '**URL-formatted name** of *this* product subcategory',
                                        ),
                                      ),
                                      subcategoryId: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          '**unique numeric identifier** of *this* product subcategory',
                                        ),
                                        v.metadata({ examples: [1] }),
                                      ),
                                      subcategoryName: v.pipe(
                                        v.string(),
                                        v.description(
                                          '**natural-language name** of *this* product subcategory',
                                        ),
                                        v.metadata({ examples: ['Air Tours'] }),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description('**array** of subcategory objects'),
                              ),
                              thumbnailURL: v.pipe(
                                v.string(),
                                v.description(
                                  "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
                                ),
                                v.metadata({
                                  examples: [
                                    'http://cache.graphicslib.viator.com/graphicslib-prelive/thumbs154x109/2280/SITours/grand-canyon-all-american-helicopter-tour-in-las-vegas-115053.jpg',
                                  ],
                                }),
                              ),
                            }),
                          ),
                        ),
                        v.description('**array** of category data objects'),
                      ),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({
          destId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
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
                v.intersect([
                  BasicErrorModelSchema,
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              defaultCurrencyCode: v.pipe(
                                v.string(),
                                v.description(
                                  '**currency code** for the currency in which pricing is displayed',
                                ),
                              ),
                              destinationId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
                                ),
                              ),
                              destinationName: v.pipe(
                                v.string(),
                                v.description('**natural-language name** of the destination'),
                              ),
                              destinationType: DestinationTypeSchema,
                              destinationUrlName: v.pipe(
                                v.string(),
                                v.description('ignore - (Viator only)'),
                              ),
                              iataCode: IataCodeSchema,
                              latitude: v.pipe(
                                v.number(),
                                v.description(
                                  "**latitude component** of the destination's geolocation",
                                ),
                              ),
                              longitude: v.pipe(
                                v.number(),
                                v.description(
                                  "**longitude component** of the destination's geolocation",
                                ),
                              ),
                              lookupId: v.pipe(
                                v.string(),
                                v.description(
                                  "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
                                ),
                              ),
                              parentId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  "**unique numeric identifier** of the destination's parent destination",
                                ),
                              ),
                              selectable: v.pipe(
                                v.boolean(),
                                v.description('ignore - (Viator only)'),
                              ),
                              sortOrder: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('**sort order** for this response'),
                              ),
                              timeZone: v.pipe(
                                v.string(),
                                v.description('**time zone** of the destination'),
                              ),
                            }),
                          ),
                        ),
                        v.description('**array** of destination objects'),
                      ),
                    }),
                  ),
                ]),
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
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
