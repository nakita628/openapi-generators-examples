import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SortOrderSchema, TopXSchema } from '../components'

export const searchHandler = new Hono()
  .post(
    '/search/freetext',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        currencyCode: Type.Optional(
          Type.String({
            description:
              '**currency code** for the currency in which to display product pricing information',
          }),
        ),
        destId: Type.Optional(
          Type.Integer({
            description:
              '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
          }),
        ),
        searchTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('PRODUCT'),
              Type.Literal('DESTINATION'),
              Type.Literal('ATTRACTION'),
              Type.Literal('RECOMMENDATION'),
            ]),
            {
              description:
                '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
            },
          ),
        ),
        sortOrder: Type.Optional(SortOrderSchema),
        text: Type.Optional(Type.String({ description: '**text** to search for' })),
        topX: Type.Optional(TopXSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        catId: Type.Optional(
          Type.Integer({
            description:
              '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
          }),
        ),
        currencyCode: Type.Optional(
          Type.String({ description: '**currency** in which to display product prices' }),
        ),
        destId: Type.Optional(
          Type.Integer({
            description:
              '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
          }),
        ),
        endDate: Type.Optional(
          Type.String({
            description:
              "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
          }),
        ),
        seoId: Type.Optional(
          Type.String({
            description:
              '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
          }),
        ),
        sortOrder: Type.Optional(
          Type.Union(
            [
              Type.Literal('TOP_SELLERS'),
              Type.Literal('REVIEW_AVG_RATING_A'),
              Type.Literal('REVIEW_AVG_RATING_D'),
              Type.Literal('PRICE_FROM_A'),
              Type.Literal('PRICE_FROM_D'),
            ],
            {
              description:
                '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
            },
          ),
        ),
        startDate: Type.Optional(
          Type.String({
            description:
              "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
          }),
        ),
        subCatId: Type.Optional(
          Type.Integer({
            description:
              '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
          }),
        ),
        topX: Type.Optional(TopXSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products/codes',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        currencyCode: Type.Optional(
          Type.String({
            description: '**currency code** for the currency in which to display product pricing',
          }),
        ),
        productCodes: Type.Optional(
          Type.Array(Type.String(), { description: '**array** of product codes to search for' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
