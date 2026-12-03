import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SortOrderSchema, TopXSchema } from '../components'

export const searchHandler = new Hono()
  .post(
    '/search/freetext',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** for the currency in which to display product pricing information',
          })
          .exactOptional(),
        destId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
          })
          .exactOptional(),
        searchTypes: z
          .array(z.enum(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION']))
          .meta({
            description:
              '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
          })
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        text: z.string().meta({ description: '**text** to search for' }).exactOptional(),
        topX: TopXSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        catId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({ description: '**currency** in which to display product prices' })
          .exactOptional(),
        destId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
          })
          .exactOptional(),
        endDate: z
          .string()
          .meta({
            description:
              "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
          })
          .exactOptional(),
        seoId: z
          .string()
          .meta({
            description:
              '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
          })
          .exactOptional(),
        sortOrder: z
          .enum([
            'TOP_SELLERS',
            'REVIEW_AVG_RATING_A',
            'REVIEW_AVG_RATING_D',
            'PRICE_FROM_A',
            'PRICE_FROM_D',
          ])
          .meta({
            description:
              '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
          })
          .exactOptional(),
        startDate: z
          .string()
          .meta({
            description:
              "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
          })
          .exactOptional(),
        subCatId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
          })
          .exactOptional(),
        topX: TopXSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products/codes',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        currencyCode: z
          .string()
          .meta({
            description: '**currency code** for the currency in which to display product pricing',
          })
          .exactOptional(),
        productCodes: z
          .array(z.string())
          .meta({ description: '**array** of product codes to search for' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
