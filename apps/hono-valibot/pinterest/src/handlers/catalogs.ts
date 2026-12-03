import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/available_filter_values',
    sValidator(
      'query',
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        feed_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        country: v.optional(CountrySchema),
        language: v.optional(CatalogsLocaleSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds',
    sValidator(
      'query',
      v.object({
        catalog_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/feeds',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsFeedCreateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds/:feed_id',
    sValidator('param', v.object({ feed_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/feeds/:feed_id',
    sValidator('param', v.object({ feed_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/feeds/:feed_id',
    sValidator('param', v.object({ feed_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsFeedUpdateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/feeds/:feed_id/ingest',
    sValidator('param', v.object({ feed_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds/:feed_id/processing_results',
    sValidator('param', v.object({ feed_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/items',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/items/batch',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsItemsBatchPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/items/batch/:batch_id',
    sValidator('param', v.object({ batch_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/processing_results/:processing_result_id/item_issues',
    sValidator('param', v.object({ processing_result_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.object({
        item_numbers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        item_validation_issue: v.optional(CatalogsItemValidationIssueSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups',
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            v.minLength(1),
            v.maxLength(1000),
          ),
        ),
        feed_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        catalog_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/product_groups',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsProductGroupsCreateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/product_groups/multiple',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsProductGroupsCreateManyRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/product_groups/multiple',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          v.minLength(1),
          v.maxLength(1000),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', v.object({ product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', v.object({ product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', v.object({ product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsProductGroupsUpdateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id/product_counts',
    sValidator('param', v.object({ product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id/products',
    sValidator('param', v.object({ product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/products/get_by_product_group_filters',
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/reports',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsReportParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/reports/stats',
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        parameters: CatalogsReportStatsParametersSchema,
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/supplemental_feeds',
    sValidator(
      'query',
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        type: v.optional(CatalogsSupplementalFeedTypeSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/supplemental_feeds',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsSupplementalFeedCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', v.object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', v.object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', v.object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsSupplementalFeedUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:catalog_id',
    sValidator('param', v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsAutoLocalizationConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    sValidator(
      'param',
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    sValidator(
      'param',
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsAutoLocalizationConfigUpdateRequestUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations',
    sValidator(
      'param',
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        target_locales: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CatalogsLocaleSchema),
          ),
        ),
        status: v.optional(CatalogsTranslationItemStatusSchema),
        merchant_item_id: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations/review',
    sValidator(
      'param',
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsTranslationApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', CatalogsCountryLocaleMappingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/batch',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', LocalInventoryItemsBatchCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/query',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', LocalInventoryItemsGetCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/local_stores',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LocalStoreIdSchema),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_stores',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', v.array(LocalStoreCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalog_id/local_stores',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LocalStoreIdSchema),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:catalog_id/local_stores',
    sValidator(
      'param',
      v.object({ catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', v.array(LocalStoreBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/supplemental_items/batch/:batch_id',
    sValidator(
      'param',
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        batch_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
