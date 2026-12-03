import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BasicErrorModelSchema,
  DestinationTypeSchema,
  IataCodeSchema,
  TopXSchema,
  WebURLSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            attractionCity: Type.Optional(
                              Type.String({
                                description:
                                  '**name** of the city in which the attraction is located',
                              }),
                            ),
                            attractionLatitude: Type.Optional(
                              Type.Number({
                                description: "**latitude component** of the attraction's location",
                              }),
                            ),
                            attractionLongitude: Type.Optional(
                              Type.Number({
                                description: "**longitude component** of the attraction's location",
                              }),
                            ),
                            attractionState: Type.Optional(
                              Type.String({
                                description:
                                  '**name** of the state in which the attraction is located',
                              }),
                            ),
                            attractionStreetAddress: Type.Optional(
                              Type.String({ description: '**street address** of the attraction' }),
                            ),
                            destinationId: Type.Optional(
                              Type.Integer({
                                description:
                                  '**unique numeric identifier** of the the destination associated with the attraction',
                              }),
                            ),
                            pageUrlName: Type.Optional(
                              Type.String({
                                description: '**URL-formatted title** of the attraction page',
                              }),
                            ),
                            photoCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of user photos published for the attraction',
                              }),
                            ),
                            primaryDestinationId: Type.Optional(
                              Type.Integer({
                                description:
                                  "**unique numeric identifier** of the attraction's primary destination",
                              }),
                            ),
                            primaryDestinationName: Type.Optional(
                              Type.String({
                                description:
                                  "**natural-language name** of the attraction's primary destination",
                              }),
                            ),
                            primaryDestinationUrlName: Type.Optional(
                              Type.String({
                                description:
                                  '**URL-formatted name** of the destination associated with *this* attraction',
                              }),
                            ),
                            productCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of products associated with the attraction',
                              }),
                            ),
                            publishedDate: Type.Optional(
                              Type.String({
                                description:
                                  '**conventionally-formatted date** on which the attraction was listed',
                              }),
                            ),
                            rating: Type.Optional(
                              Type.Number({
                                description: '**average user rating** of the attraction',
                              }),
                            ),
                            seoId: Type.Optional(
                              Type.Integer({
                                description:
                                  '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
                              }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({ description: '**sort order** of *this* listing' }),
                            ),
                            thumbnailHiResURL: Type.Optional(
                              Type.String({
                                description:
                                  "**URL** for the attraction's high-resolution thumbnail image",
                              }),
                            ),
                            thumbnailURL: Type.Optional(
                              Type.String({
                                description: "**URL** the attraction's thumbnail image",
                              }),
                            ),
                            title: Type.Optional(
                              Type.String({
                                description: '**natural-language title** of the attraction',
                              }),
                            ),
                            webURL: Type.Optional(WebURLSchema),
                          }),
                          { description: '**array** of attraction objects' },
                        ),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          destId: Type.Optional(
            Type.Integer({
              description:
                '**unique numeric identifier** of the destination in which to search for attractions',
            }),
          ),
          sortOrder: Type.Optional(
            Type.Union(
              [
                Type.Literal('SEO_PUBLISHED_DATE_D'),
                Type.Literal('SEO_PUBLISHED_DATE_A'),
                Type.Literal('SEO_REVIEW_AVG_RATING_D'),
                Type.Literal('SEO_REVIEW_AVG_RATING_A'),
                Type.Literal('SEO_ALPHABETICAL'),
              ],
              {
                description:
                  '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
              },
            ),
          ),
          topX: Type.Optional(TopXSchema),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            groupName: Type.Optional(
                              Type.String({
                                description: '**natural-language name** of *this* product category',
                                examples: ['Air, Helicopter and Balloon Tours'],
                              }),
                            ),
                            groupUrlName: Type.Optional(
                              Type.String({
                                description: '**URL-formatted name** of *this* product category',
                              }),
                            ),
                            id: Type.Optional(
                              Type.Integer({
                                description: '**unique numeric identifier** for the category',
                                examples: [1],
                              }),
                            ),
                            productCount: Type.Optional(
                              Type.Integer({
                                description:
                                  '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
                                examples: [47],
                              }),
                            ),
                            subcategories: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  categoryId: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**unique numeric identifier** of *this* product category',
                                      examples: [1],
                                    }),
                                  ),
                                  sortorder: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**sort order** (suggested) of the subcategory within the category',
                                      examples: [1],
                                    }),
                                  ),
                                  subCategoryUrlName: Type.Optional(
                                    Type.String({
                                      description:
                                        '**URL-formatted name** of *this* product subcategory',
                                    }),
                                  ),
                                  subcategoryId: Type.Optional(
                                    Type.Integer({
                                      description:
                                        '**unique numeric identifier** of *this* product subcategory',
                                      examples: [1],
                                    }),
                                  ),
                                  subcategoryName: Type.Optional(
                                    Type.String({
                                      description:
                                        '**natural-language name** of *this* product subcategory',
                                      examples: ['Air Tours'],
                                    }),
                                  ),
                                }),
                                { description: '**array** of subcategory objects' },
                              ),
                            ),
                            thumbnailURL: Type.Optional(
                              Type.String({
                                description:
                                  "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
                                examples: [
                                  'http://cache.graphicslib.viator.com/graphicslib-prelive/thumbs154x109/2280/SITours/grand-canyon-all-american-helicopter-tour-in-las-vegas-115053.jpg',
                                ],
                              }),
                            ),
                          }),
                          { description: '**array** of category data objects' },
                        ),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          destId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    BasicErrorModelSchema,
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            defaultCurrencyCode: Type.Optional(
                              Type.String({
                                description:
                                  '**currency code** for the currency in which pricing is displayed',
                              }),
                            ),
                            destinationId: Type.Optional(
                              Type.Integer({
                                description:
                                  '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
                              }),
                            ),
                            destinationName: Type.Optional(
                              Type.String({
                                description: '**natural-language name** of the destination',
                              }),
                            ),
                            destinationType: Type.Optional(DestinationTypeSchema),
                            destinationUrlName: Type.Optional(
                              Type.String({ description: 'ignore - (Viator only)' }),
                            ),
                            iataCode: Type.Optional(IataCodeSchema),
                            latitude: Type.Optional(
                              Type.Number({
                                description:
                                  "**latitude component** of the destination's geolocation",
                              }),
                            ),
                            longitude: Type.Optional(
                              Type.Number({
                                description:
                                  "**longitude component** of the destination's geolocation",
                              }),
                            ),
                            lookupId: Type.Optional(
                              Type.String({
                                description:
                                  "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
                              }),
                            ),
                            parentId: Type.Optional(
                              Type.Integer({
                                description:
                                  "**unique numeric identifier** of the destination's parent destination",
                              }),
                            ),
                            selectable: Type.Optional(
                              Type.Boolean({ description: 'ignore - (Viator only)' }),
                            ),
                            sortOrder: Type.Optional(
                              Type.Integer({ description: '**sort order** for this response' }),
                            ),
                            timeZone: Type.Optional(
                              Type.String({ description: '**time zone** of the destination' }),
                            ),
                          }),
                          { description: '**array** of destination objects' },
                        ),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
