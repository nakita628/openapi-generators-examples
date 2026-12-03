import { t, type UnwrapSchema } from 'elysia'
import {
  BasicErrorModelSchema,
  DestinationTypeSchema,
  IataCodeSchema,
  TopXSchema,
  WebURLSchema,
} from '../../components/schemas'

export const TaxonomyModel = {
  taxonomyAttractionsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  taxonomyAttractionsBody: t.Object({
    destId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '**unique numeric identifier** of the destination in which to search for attractions',
      }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(
        [
          'SEO_PUBLISHED_DATE_D',
          'SEO_PUBLISHED_DATE_A',
          'SEO_REVIEW_AVG_RATING_D',
          'SEO_REVIEW_AVG_RATING_A',
          'SEO_ALPHABETICAL',
        ],
        {
          description:
            '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
          default: undefined,
        },
      ),
    ),
    topX: t.Optional(TopXSchema),
  }),
  taxonomyAttractionsResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            attractionCity: t.Optional(
              t.String({ description: '**name** of the city in which the attraction is located' }),
            ),
            attractionLatitude: t.Optional(
              t.Number({ description: "**latitude component** of the attraction's location" }),
            ),
            attractionLongitude: t.Optional(
              t.Number({ description: "**longitude component** of the attraction's location" }),
            ),
            attractionState: t.Optional(
              t.String({ description: '**name** of the state in which the attraction is located' }),
            ),
            attractionStreetAddress: t.Optional(
              t.String({ description: '**street address** of the attraction' }),
            ),
            destinationId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '**unique numeric identifier** of the the destination associated with the attraction',
              }),
            ),
            pageUrlName: t.Optional(
              t.String({ description: '**URL-formatted title** of the attraction page' }),
            ),
            photoCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of user photos published for the attraction',
              }),
            ),
            primaryDestinationId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "**unique numeric identifier** of the attraction's primary destination",
              }),
            ),
            primaryDestinationName: t.Optional(
              t.String({
                description: "**natural-language name** of the attraction's primary destination",
              }),
            ),
            primaryDestinationUrlName: t.Optional(
              t.String({
                description:
                  '**URL-formatted name** of the destination associated with *this* attraction',
              }),
            ),
            productCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**number** of products associated with the attraction',
              }),
            ),
            publishedDate: t.Optional(
              t.String({
                description: '**conventionally-formatted date** on which the attraction was listed',
              }),
            ),
            rating: t.Optional(
              t.Number({ description: '**average user rating** of the attraction' }),
            ),
            seoId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
              }),
            ),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort order** of *this* listing',
              }),
            ),
            thumbnailHiResURL: t.Optional(
              t.String({
                description: "**URL** for the attraction's high-resolution thumbnail image",
              }),
            ),
            thumbnailURL: t.Optional(
              t.String({ description: "**URL** the attraction's thumbnail image" }),
            ),
            title: t.Optional(
              t.String({ description: '**natural-language title** of the attraction' }),
            ),
            webURL: t.Optional(WebURLSchema),
          }),
          { description: '**array** of attraction objects' },
        ),
      ),
    }),
  ]),
  taxonomyCategoriesQuery: t.Object({
    destId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  taxonomyCategoriesHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  taxonomyCategoriesResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            groupName: t.Optional(
              t.String({
                example: 'Air, Helicopter and Balloon Tours',
                description: '**natural-language name** of *this* product category',
              }),
            ),
            groupUrlName: t.Optional(
              t.String({ description: '**URL-formatted name** of *this* product category' }),
            ),
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: '**unique numeric identifier** for the category',
              }),
            ),
            productCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 47,
                description:
                  '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
              }),
            ),
            subcategories: t.Optional(
              t.Array(
                t.Object({
                  categoryId: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description: '**unique numeric identifier** of *this* product category',
                    }),
                  ),
                  sortorder: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '**sort order** (suggested) of the subcategory within the category',
                    }),
                  ),
                  subCategoryUrlName: t.Optional(
                    t.String({
                      description: '**URL-formatted name** of *this* product subcategory',
                    }),
                  ),
                  subcategoryId: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description: '**unique numeric identifier** of *this* product subcategory',
                    }),
                  ),
                  subcategoryName: t.Optional(
                    t.String({
                      example: 'Air Tours',
                      description: '**natural-language name** of *this* product subcategory',
                    }),
                  ),
                }),
                { description: '**array** of subcategory objects' },
              ),
            ),
            thumbnailURL: t.Optional(
              t.String({
                example:
                  'http://cache.graphicslib.viator.com/graphicslib-prelive/thumbs154x109/2280/SITours/grand-canyon-all-american-helicopter-tour-in-las-vegas-115053.jpg',
                description:
                  "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
              }),
            ),
          }),
          { description: '**array** of category data objects' },
        ),
      ),
    }),
  ]),
  taxonomyDestinationsHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  taxonomyDestinationsResponse200: t.Intersect([
    BasicErrorModelSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            defaultCurrencyCode: t.Optional(
              t.String({
                description: '**currency code** for the currency in which pricing is displayed',
              }),
            ),
            destinationId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
              }),
            ),
            destinationName: t.Optional(
              t.String({ description: '**natural-language name** of the destination' }),
            ),
            destinationType: t.Optional(DestinationTypeSchema),
            destinationUrlName: t.Optional(t.String({ description: 'ignore - (Viator only)' })),
            iataCode: t.Optional(IataCodeSchema),
            latitude: t.Optional(
              t.Number({ description: "**latitude component** of the destination's geolocation" }),
            ),
            longitude: t.Optional(
              t.Number({ description: "**longitude component** of the destination's geolocation" }),
            ),
            lookupId: t.Optional(
              t.String({
                description:
                  "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
              }),
            ),
            parentId: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "**unique numeric identifier** of the destination's parent destination",
              }),
            ),
            selectable: t.Optional(t.Boolean({ description: 'ignore - (Viator only)' })),
            sortOrder: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '**sort order** for this response',
              }),
            ),
            timeZone: t.Optional(t.String({ description: '**time zone** of the destination' })),
          }),
          { description: '**array** of destination objects' },
        ),
      ),
    }),
  ]),
} as const

export type TaxonomyModel = {
  [k in keyof typeof TaxonomyModel]: UnwrapSchema<(typeof TaxonomyModel)[k]>
}
