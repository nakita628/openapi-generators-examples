import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CatalogCreateSchema,
  CatalogUpdateSchema,
  CatalogsAutoLocalizationConfigCreateRequestSchema,
  CatalogsAutoLocalizationConfigUpdateRequestUpdateSchema,
  CatalogsCountryLocaleMappingUpdateSchema,
  CatalogsFeedCreateRequestSchemaSchema,
  CatalogsFeedUpdateRequestSchemaSchema,
  CatalogsItemValidationIssueSchema,
  CatalogsItemsBatchPostRequestSchema,
  CatalogsItemsRequestSchema,
  CatalogsListProductsByFilterRequestSchema,
  CatalogsLocaleSchema,
  CatalogsProductGroupsCreateManyRequestSchemaSchema,
  CatalogsProductGroupsCreateRequestSchemaSchema,
  CatalogsProductGroupsUpdateRequestSchemaSchema,
  CatalogsReportParametersSchema,
  CatalogsReportStatsParametersSchema,
  CatalogsSupplementalFeedCreateSchema,
  CatalogsSupplementalFeedTypeSchema,
  CatalogsSupplementalFeedUpdateSchema,
  CatalogsTranslationApprovalRequestSchema,
  CatalogsTranslationItemStatusSchema,
  CountrySchema,
  LocalInventoryItemsBatchCreateSchema,
  LocalInventoryItemsGetCreateSchema,
  LocalStoreBatchUpdateSchema,
  LocalStoreCreateSchema,
  LocalStoreIdSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/available_filter_values',
    sValidator(
      'query',
      type({
        catalog_id: type('string').and(/^\d+$/),
        'feed_id?': type('string').and(/^\d+$/),
        'country?': CountrySchema,
        'language?': CatalogsLocaleSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds',
    sValidator(
      'query',
      type({
        'catalog_id?': type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/feeds',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsFeedCreateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds/:feed_id',
    sValidator('param', type({ feed_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/feeds/:feed_id',
    sValidator('param', type({ feed_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/feeds/:feed_id',
    sValidator('param', type({ feed_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsFeedUpdateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/feeds/:feed_id/ingest',
    sValidator('param', type({ feed_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds/:feed_id/processing_results',
    sValidator('param', type({ feed_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/items',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/items/batch',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsItemsBatchPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/items/batch/:batch_id',
    sValidator('param', type({ batch_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/processing_results/:processing_result_id/item_issues',
    sValidator('param', type({ processing_result_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'item_numbers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'item_validation_issue?': CatalogsItemValidationIssueSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups',
    sValidator(
      'query',
      type({
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ).and(type('1 <= unknown[] <= 1000')),
        ),
        'feed_id?': type('string').and(/^\d+$/),
        'catalog_id?': type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/product_groups',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsProductGroupsCreateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/product_groups/multiple',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsProductGroupsCreateManyRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/product_groups/multiple',
    sValidator(
      'query',
      type({
        id: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ).and(type('1 <= unknown[] <= 1000')),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', type({ product_group_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', type({ product_group_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', type({ product_group_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsProductGroupsUpdateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id/product_counts',
    sValidator('param', type({ product_group_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id/products',
    sValidator('param', type({ product_group_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/products/get_by_product_group_filters',
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CatalogsListProductsByFilterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/reports',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/reports',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsReportParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/reports/stats',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        parameters: CatalogsReportStatsParametersSchema,
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/supplemental_feeds',
    sValidator(
      'query',
      type({
        catalog_id: type('string').and(/^\d+$/),
        'type?': CatalogsSupplementalFeedTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/supplemental_feeds',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsSupplementalFeedCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', type({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', type({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', type({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsSupplementalFeedUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:catalog_id',
    sValidator('param', type({ catalog_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsAutoLocalizationConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsAutoLocalizationConfigUpdateRequestUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'target_locales?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CatalogsLocaleSchema).array(),
        ),
        'status?': CatalogsTranslationItemStatusSchema,
        'merchant_item_id?': 'string',
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations/review',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsTranslationApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', CatalogsCountryLocaleMappingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/batch',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', LocalInventoryItemsBatchCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/query',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', LocalInventoryItemsGetCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/local_stores',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LocalStoreIdSchema).array(),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_stores',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', type(LocalStoreCreateSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalog_id/local_stores',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LocalStoreIdSchema).array(),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:catalog_id/local_stores',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', type(LocalStoreBatchUpdateSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/supplemental_items/batch/:batch_id',
    sValidator(
      'param',
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        batch_id: type('string').and(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
