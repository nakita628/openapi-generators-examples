import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SortOrderSchema, TopXSchema } from '../components'

export const searchHandler = new Hono()
  .post(
    '/search/freetext',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display product pricing information',
        ),
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
        ),
        'searchTypes?': type("'PRODUCT' | 'DESTINATION' | 'ATTRACTION' | 'RECOMMENDATION'")
          .array()
          .describe(
            '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
          ),
        'sortOrder?': SortOrderSchema,
        'text?': type('string').describe('**text** to search for'),
        'topX?': TopXSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'catId?': type('number.integer').describe(
          '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
        ),
        'currencyCode?': type('string').describe('**currency** in which to display product prices'),
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
        ),
        'endDate?': type('string').describe(
          "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
        ),
        'seoId?': type('string').describe(
          '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
        ),
        'sortOrder?': type(
          "'TOP_SELLERS' | 'REVIEW_AVG_RATING_A' | 'REVIEW_AVG_RATING_D' | 'PRICE_FROM_A' | 'PRICE_FROM_D'",
        ).describe(
          '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
        ),
        'startDate?': type('string').describe(
          "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
        ),
        'subCatId?': type('number.integer').describe(
          '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
        ),
        'topX?': TopXSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products/codes',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display product pricing',
        ),
        'productCodes?': type('string[]').describe('**array** of product codes to search for'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
