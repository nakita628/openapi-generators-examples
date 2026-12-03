import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SortOrderSchema, TopXSchema } from '../components'

export const searchHandler = new Hono()
  .post(
    '/search/freetext',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency in which to display product pricing information',
            ),
          ),
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
            ),
          ),
          searchTypes: v.pipe(
            v.array(v.picklist(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION'])),
            v.description(
              '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
            ),
          ),
          sortOrder: SortOrderSchema,
          text: v.pipe(v.string(), v.description('**text** to search for')),
          topX: TopXSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          catId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency** in which to display product prices'),
          ),
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.description(
              "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
            ),
          ),
          seoId: v.pipe(
            v.string(),
            v.description(
              '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            ),
          ),
          sortOrder: v.pipe(
            v.picklist([
              'TOP_SELLERS',
              'REVIEW_AVG_RATING_A',
              'REVIEW_AVG_RATING_D',
              'PRICE_FROM_A',
              'PRICE_FROM_D',
            ]),
            v.description(
              '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
            ),
          ),
          startDate: v.pipe(
            v.string(),
            v.description(
              "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
            ),
          ),
          subCatId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
            ),
          ),
          topX: TopXSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products/codes',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency code** for the currency in which to display product pricing'),
          ),
          productCodes: v.pipe(
            v.array(v.string()),
            v.description('**array** of product codes to search for'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
