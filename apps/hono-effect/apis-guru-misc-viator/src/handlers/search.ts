import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SortOrderSchema, TopXSchema } from '../components'

export const searchHandler = new Hono()
  .post(
    '/search/freetext',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**currency code** for the currency in which to display product pricing information',
            }),
          ),
          destId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
            }),
          ),
          searchTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION']),
            ).annotate({
              description:
                '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
            }),
          ),
          sortOrder: Schema.optionalKey(SortOrderSchema),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: '**text** to search for' }),
          ),
          topX: Schema.optionalKey(TopXSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: '**currency** in which to display product prices',
            }),
          ),
          destId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
            }),
          ),
          seoId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Literals([
              'TOP_SELLERS',
              'REVIEW_AVG_RATING_A',
              'REVIEW_AVG_RATING_D',
              'PRICE_FROM_A',
              'PRICE_FROM_D',
            ]).annotate({
              description:
                '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
            }),
          ),
          subCatId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
            }),
          ),
          topX: Schema.optionalKey(TopXSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/products/codes',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: '**currency code** for the currency in which to display product pricing',
            }),
          ),
          productCodes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: '**array** of product codes to search for',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
