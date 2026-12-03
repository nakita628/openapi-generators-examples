import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  CatalogsReportDistributionIssueFilterSchema,
  CatalogsReportFeedIngestionFilterSchema,
  CatalogsReportParametersSchema,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/available_filter_values',
    sValidator(
      'query',
      z.object({
        catalog_id: z.string().regex(/^\d+$/),
        feed_id: z.string().regex(/^\d+$/).exactOptional(),
        country: CountrySchema.exactOptional(),
        language: CatalogsLocaleSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds',
    sValidator(
      'query',
      z.object({
        catalog_id: z.string().regex(/^\d+$/).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/feeds',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsFeedCreateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds/:feed_id',
    sValidator('param', z.object({ feed_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/feeds/:feed_id',
    sValidator('param', z.object({ feed_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/feeds/:feed_id',
    sValidator('param', z.object({ feed_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsFeedUpdateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/feeds/:feed_id/ingest',
    sValidator('param', z.object({ feed_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds/:feed_id/processing_results',
    sValidator('param', z.object({ feed_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/items',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/items/batch',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsItemsBatchPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/items/batch/:batch_id',
    sValidator('param', z.object({ batch_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/processing_results/:processing_result_id/item_issues',
    sValidator('param', z.object({ processing_result_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({
        item_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        item_validation_issue: CatalogsItemValidationIssueSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              )
              .min(1)
              .max(1000),
          )
          .exactOptional(),
        feed_id: z.string().regex(/^\d+$/).exactOptional(),
        catalog_id: z.string().regex(/^\d+$/).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/product_groups',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsProductGroupsCreateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/product_groups/multiple',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsProductGroupsCreateManyRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/product_groups/multiple',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            )
            .min(1)
            .max(1000),
        ),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', z.object({ product_group_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', z.object({ product_group_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/product_groups/:product_group_id',
    sValidator('param', z.object({ product_group_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsProductGroupsUpdateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id/product_counts',
    sValidator('param', z.object({ product_group_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id/products',
    sValidator('param', z.object({ product_group_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/products/get_by_product_group_filters',
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CatalogsListProductsByFilterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/reports',
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/reports',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsReportParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/reports/stats',
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        parameters: z
          .discriminatedUnion('catalog_type', [
            z
              .object({
                catalog_type: z.literal('RETAIL'),
                report: z.union([
                  z.intersection(
                    CatalogsReportFeedIngestionFilterSchema,
                    z.object({ report_type: z.literal('FEED_INGESTION_ISSUES') }),
                  ),
                  z.intersection(
                    CatalogsReportDistributionIssueFilterSchema,
                    z.object({ report_type: z.literal('DISTRIBUTION_ISSUES') }),
                  ),
                ]),
              })
              .meta({ description: 'Parameters for retail report' }),
            z
              .object({
                catalog_type: z.literal('HOTEL'),
                report: z.union([
                  z.intersection(
                    CatalogsReportFeedIngestionFilterSchema,
                    z.object({ report_type: z.literal('FEED_INGESTION_ISSUES') }),
                  ),
                  z.intersection(
                    CatalogsReportDistributionIssueFilterSchema,
                    z.object({ report_type: z.literal('DISTRIBUTION_ISSUES') }),
                  ),
                ]),
              })
              .meta({ description: 'Parameters for hotel report' }),
          ])
          .meta({ description: 'Report stats parameters' }),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/supplemental_feeds',
    sValidator(
      'query',
      z.object({
        catalog_id: z.string().regex(/^\d+$/),
        type: CatalogsSupplementalFeedTypeSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/supplemental_feeds',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsSupplementalFeedCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', z.object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', z.object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/supplemental_feeds/:feed_id',
    sValidator('param', z.object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsSupplementalFeedUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:catalog_id',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsAutoLocalizationConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    sValidator(
      'param',
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    sValidator(
      'param',
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsAutoLocalizationConfigUpdateRequestUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations',
    sValidator(
      'param',
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        target_locales: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CatalogsLocaleSchema),
          )
          .exactOptional(),
        status: CatalogsTranslationItemStatusSchema.exactOptional(),
        merchant_item_id: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations/review',
    sValidator(
      'param',
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsTranslationApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', CatalogsCountryLocaleMappingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalog_id/country_locale_mapping',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/batch',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', LocalInventoryItemsBatchCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/query',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', LocalInventoryItemsGetCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/local_stores',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocalStoreIdSchema),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_stores',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', z.array(LocalStoreCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalog_id/local_stores',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LocalStoreIdSchema),
        ),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:catalog_id/local_stores',
    sValidator('param', z.object({ catalog_id: z.string().regex(/^\d+$/).max(19) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', z.array(LocalStoreBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/supplemental_items/batch/:batch_id',
    sValidator(
      'param',
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        batch_id: z.string().regex(/^\d+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
