import { Hono } from 'hono'
import {
  getCatalogsHandler,
  postCatalogsHandler,
  getCatalogsAvailableFilterValuesHandler,
  getCatalogsFeedsHandler,
  postCatalogsFeedsHandler,
  getCatalogsFeedsFeedIdHandler,
  deleteCatalogsFeedsFeedIdHandler,
  patchCatalogsFeedsFeedIdHandler,
  postCatalogsFeedsFeedIdIngestHandler,
  getCatalogsFeedsFeedIdProcessingResultsHandler,
  postCatalogsItemsHandler,
  postCatalogsItemsBatchHandler,
  getCatalogsItemsBatchBatchIdHandler,
  getCatalogsProcessingResultsProcessingResultIdItemIssuesHandler,
  getCatalogsProductGroupsHandler,
  postCatalogsProductGroupsHandler,
  postCatalogsProductGroupsMultipleHandler,
  deleteCatalogsProductGroupsMultipleHandler,
  getCatalogsProductGroupsProductGroupIdHandler,
  deleteCatalogsProductGroupsProductGroupIdHandler,
  patchCatalogsProductGroupsProductGroupIdHandler,
  getCatalogsProductGroupsProductGroupIdProductCountsHandler,
  getCatalogsProductGroupsProductGroupIdProductsHandler,
  postCatalogsProductsGetByProductGroupFiltersHandler,
  getCatalogsReportsHandler,
  postCatalogsReportsHandler,
  getCatalogsReportsStatsHandler,
  getCatalogsSupplementalFeedsHandler,
  postCatalogsSupplementalFeedsHandler,
  getCatalogsSupplementalFeedsFeedIdHandler,
  deleteCatalogsSupplementalFeedsFeedIdHandler,
  patchCatalogsSupplementalFeedsFeedIdHandler,
  patchCatalogsCatalogIdHandler,
  postCatalogsCatalogIdAutoLocalizationConfigsHandler,
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdHandler,
  putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdHandler,
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsHandler,
  postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReviewHandler,
  getCatalogsCatalogIdCountryLocaleMappingHandler,
  putCatalogsCatalogIdCountryLocaleMappingHandler,
  deleteCatalogsCatalogIdCountryLocaleMappingHandler,
  postCatalogsCatalogIdLocalInventoryItemsBatchHandler,
  postCatalogsCatalogIdLocalInventoryItemsQueryHandler,
  getCatalogsCatalogIdLocalStoresHandler,
  postCatalogsCatalogIdLocalStoresHandler,
  deleteCatalogsCatalogIdLocalStoresHandler,
  patchCatalogsCatalogIdLocalStoresHandler,
  getCatalogsCatalogIdSupplementalItemsBatchBatchIdHandler,
} from '../routes'

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    getCatalogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs',
    postCatalogsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/available_filter_values',
    getCatalogsAvailableFilterValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/feeds',
    getCatalogsFeedsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/feeds',
    postCatalogsFeedsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/feeds/:feed_id',
    getCatalogsFeedsFeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/feeds/:feed_id',
    deleteCatalogsFeedsFeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/catalogs/feeds/:feed_id',
    patchCatalogsFeedsFeedIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/feeds/:feed_id/ingest',
    postCatalogsFeedsFeedIdIngestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/feeds/:feed_id/processing_results',
    getCatalogsFeedsFeedIdProcessingResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/items',
    postCatalogsItemsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/items/batch',
    postCatalogsItemsBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/items/batch/:batch_id',
    getCatalogsItemsBatchBatchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/processing_results/:processing_result_id/item_issues',
    getCatalogsProcessingResultsProcessingResultIdItemIssuesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/catalogs/product_groups',
    getCatalogsProductGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/product_groups',
    postCatalogsProductGroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/product_groups/multiple',
    postCatalogsProductGroupsMultipleHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/product_groups/multiple',
    deleteCatalogsProductGroupsMultipleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/product_groups/:product_group_id',
    getCatalogsProductGroupsProductGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/product_groups/:product_group_id',
    deleteCatalogsProductGroupsProductGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/catalogs/product_groups/:product_group_id',
    patchCatalogsProductGroupsProductGroupIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/product_groups/:product_group_id/product_counts',
    getCatalogsProductGroupsProductGroupIdProductCountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/product_groups/:product_group_id/products',
    getCatalogsProductGroupsProductGroupIdProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/products/get_by_product_group_filters',
    postCatalogsProductsGetByProductGroupFiltersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/reports',
    getCatalogsReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/reports',
    postCatalogsReportsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/reports/stats',
    getCatalogsReportsStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/supplemental_feeds',
    getCatalogsSupplementalFeedsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/supplemental_feeds',
    postCatalogsSupplementalFeedsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/supplemental_feeds/:feed_id',
    getCatalogsSupplementalFeedsFeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/supplemental_feeds/:feed_id',
    deleteCatalogsSupplementalFeedsFeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/catalogs/supplemental_feeds/:feed_id',
    patchCatalogsSupplementalFeedsFeedIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/catalogs/:catalog_id',
    patchCatalogsCatalogIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs',
    postCatalogsCatalogIdAutoLocalizationConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations',
    getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations/review',
    postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReviewHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/catalogs/:catalog_id/country_locale_mapping',
    getCatalogsCatalogIdCountryLocaleMappingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/catalogs/:catalog_id/country_locale_mapping',
    putCatalogsCatalogIdCountryLocaleMappingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/:catalog_id/country_locale_mapping',
    deleteCatalogsCatalogIdCountryLocaleMappingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/batch',
    postCatalogsCatalogIdLocalInventoryItemsBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/query',
    postCatalogsCatalogIdLocalInventoryItemsQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/:catalog_id/local_stores',
    getCatalogsCatalogIdLocalStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/:catalog_id/local_stores',
    postCatalogsCatalogIdLocalStoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/:catalog_id/local_stores',
    deleteCatalogsCatalogIdLocalStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/catalogs/:catalog_id/local_stores',
    patchCatalogsCatalogIdLocalStoresHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/:catalog_id/supplemental_items/batch/:batch_id',
    getCatalogsCatalogIdSupplementalItemsBatchBatchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
