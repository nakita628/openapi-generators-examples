import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogSchema,
  CatalogsAutoLocalizationConfigResponseSchema,
  CatalogsAutoLocalizationRoundingRuleSchema,
  CatalogsAutoLocalizationSourceFeedSchema,
  CatalogsAvailableFilterValuesSchema,
  CatalogsCountryLocaleEntrySchema,
  CatalogsCountryLocaleMappingSchema,
  CatalogsCreateReportResponseSchema,
  CatalogsFeedCreateRequestSchemaSchema,
  CatalogsFeedIngestionSchema,
  CatalogsFeedProcessingResultSchema,
  CatalogsFeedSchema,
  CatalogsFeedUpdateRequestSchemaSchema,
  CatalogsItemValidationIssueSchema,
  CatalogsItemValidationIssuesSchema,
  CatalogsItemsBatchPostRequestSchema,
  CatalogsItemsBatchSchema,
  CatalogsItemsPostFiltersSchema,
  CatalogsListProductsByFilterRequestSchema,
  CatalogsLocaleSchema,
  CatalogsProductGroupProductCountsVerticalSchema,
  CatalogsProductGroupsCreateManyRequestSchemaSchema,
  CatalogsProductGroupsCreateManyResponse201ItemsSchema,
  CatalogsProductGroupsCreateRequestSchemaSchema,
  CatalogsProductGroupsUpdateRequestSchemaSchema,
  CatalogsProductSchema,
  CatalogsReportParametersSchema,
  CatalogsReportSchema,
  CatalogsReportStatsParametersSchema,
  CatalogsReportStatsSchema,
  CatalogsSupplementalFeedSchema,
  CatalogsSupplementalFeedTypeSchema,
  CatalogsSupplementalFeedVariantsSchema,
  CatalogsSupplementalFeedVariantsUpdateSchema,
  CatalogsTranslationApprovalResponseSchema,
  CatalogsTranslationApprovalScopeSchema,
  CatalogsTranslationItemSchema,
  CatalogsTranslationItemStatusSchema,
  CatalogsTranslationReviewStatusSchema,
  CatalogsTypeSchema,
  CatalogsVerticalProductGroupSchema,
  CountrySchema,
  ItemIdStoreCodePairSchema,
  ItemResponseSchema,
  LanguageSchema,
  LocalInventoryItemsGetSchema,
  LocalInventoryOperationSchema,
  LocalStoreBatchUpdateSchema,
  LocalStoreCreateSchema,
  LocalStoreIdSchema,
  LocalStoreSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibStatus204Schema,
  SupplementalItemsBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const catalogsRouter = t.router({
  getCatalogs: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogs: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        catalog_type: CatalogsTypeSchema,
        name: type('string').describe('A human-friendly name associated to a catalog entity.'),
      }),
    )
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsAvailableFilterValues: t.procedure
    .input(
      type({
        catalog_id: type('string').and(/^\d+$/),
        'feed_id?': type('string').and(/^\d+$/),
        'country?': CountrySchema,
        'language?': CatalogsLocaleSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsAvailableFilterValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeeds: t.procedure
    .input(
      type({
        'catalog_id?': type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogsFeedSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsFeeds: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CatalogsFeedCreateRequestSchemaSchema,
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeedsFeedId: t.procedure
    .input(
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsFeedsFeedId: t.procedure
    .input(
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsFeedsFeedId: t.procedure
    .input(
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CatalogsFeedUpdateRequestSchemaSchema,
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsFeedsFeedIdIngest: t.procedure
    .input(
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsFeedIngestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeedsFeedIdProcessingResults: t.procedure
    .input(
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({
        'bookmark?': 'string | null',
        items: type(CatalogsFeedProcessingResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsItems: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        country: CountrySchema,
        filters: CatalogsItemsPostFiltersSchema,
        language: type(CatalogsLocaleSchema)
          .or(LanguageSchema)
          .describe('We recommend using the CatalogsLocale values.'),
      }),
    )
    .output(type({ items: type(ItemResponseSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsItemsBatch: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CatalogsItemsBatchPostRequestSchema,
      }),
    )
    .output(CatalogsItemsBatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsItemsBatchBatchId: t.procedure
    .input(
      type({
        batch_id: PinterestLibIntegerFormatTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsItemsBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProcessingResultsProcessingResultIdItemIssues: t.procedure
    .input(
      type({
        processing_result_id: type('string').and(/^\d+$/),
        'item_numbers?': 'number.integer[]',
        'item_validation_issue?': CatalogsItemValidationIssueSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({
        'bookmark?': 'string | null',
        items: type(CatalogsItemValidationIssuesSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroups: t.procedure
    .input(
      type({
        'id?': type('number.integer[]').and(type('1 <= unknown[] <= 1000')),
        'feed_id?': type('string').and(/^\d+$/),
        'catalog_id?': type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({
        'bookmark?': 'string | null',
        items: type(CatalogsVerticalProductGroupSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductGroups: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CatalogsProductGroupsCreateRequestSchemaSchema,
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductGroupsMultiple: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CatalogsProductGroupsCreateManyRequestSchemaSchema,
      }),
    )
    .output(type(CatalogsProductGroupsCreateManyResponse201ItemsSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsProductGroupsMultiple: t.procedure
    .input(
      type({
        id: type('number.integer[]').and(type('1 <= unknown[] <= 1000')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CatalogsProductGroupsUpdateRequestSchemaSchema,
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupIdProductCounts: t.procedure
    .input(
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsProductGroupProductCountsVerticalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupIdProducts: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        product_group_id: type('string').and(/^\d+$/),
        'pin_metrics?': 'boolean',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogsProductSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductsGetByProductGroupFilters: t.procedure
    .input(
      type({
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': 'boolean',
        body: CatalogsListProductsByFilterRequestSchema,
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogsProductSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsReports: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: 'string',
      }),
    )
    .output(CatalogsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsReports: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: CatalogsReportParametersSchema,
      }),
    )
    .output(CatalogsCreateReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsReportsStats: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        parameters: CatalogsReportStatsParametersSchema,
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogsReportStatsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsSupplementalFeeds: t.procedure
    .input(
      type({
        catalog_id: type('string').and(/^\d+$/),
        'type?': CatalogsSupplementalFeedTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(CatalogsSupplementalFeedSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsSupplementalFeeds: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        feed: CatalogsSupplementalFeedVariantsSchema.describe('Supplemental feed payload.'),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      type({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      type({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      type({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'feed?': CatalogsSupplementalFeedVariantsUpdateSchema.describe(
          'Supplemental feed payload.',
        ),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsCatalogId: t.procedure
    .input(
      type({
        catalog_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'catalog_type?': CatalogsTypeSchema,
        'country?': CountrySchema.describe(
          'Catalog-level default country (ISO 3166-1 alpha-2) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `locale` to enable INTL supplemental feeds.',
        ),
        'locale?': CatalogsLocaleSchema.describe(
          'Catalog-level default locale (normalized BCP-47 tag) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `country` to enable INTL supplemental feeds.',
        ),
        'name?': type('string').describe('A human-friendly name associated to a catalog entity.'),
      }),
    )
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdAutoLocalizationConfigs: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        rounding_rule: CatalogsAutoLocalizationRoundingRuleSchema.describe(
          'Price rounding rule to apply to converted prices.',
        ),
        source_feeds: type(type(CatalogsAutoLocalizationSourceFeedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Source (PRIMARY) feeds to localize from. The server materializes the full\nsource_feed x target_locale cross-product into locale rows.',
          ),
        target_country: CountrySchema.describe(
          'ISO 3166-1 alpha-2 target country to localize for. Together with the\ncatalog this forms the config identity.',
        ),
        target_locales: type(type(CatalogsLocaleSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Target locales to generate. Each must be allowed for `target_country`.'),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'rounding_rule?': CatalogsAutoLocalizationRoundingRuleSchema.describe(
          'Price rounding rule to apply to converted prices.',
        ),
        'source_feeds?': type(type(CatalogsAutoLocalizationSourceFeedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Desired full set of source (PRIMARY) feeds (see model description for upsert semantics).',
          ),
        'target_locales?': type(type(CatalogsLocaleSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Desired full set of target locales (see model description for upsert semantics).',
          ),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'target_locales?': type(CatalogsLocaleSchema).array(),
        'status?': CatalogsTranslationItemStatusSchema,
        'merchant_item_id?': 'string',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(CatalogsTranslationItemSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview:
    t.procedure
      .input(
        type({
          catalog_id: type('string')
            .and(/^\d+$/)
            .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
          auto_localization_config_id: type('string').and(/^\d+$/),
          'ad_account_id?': type('string')
            .and(/^\d+$/)
            .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
          scope: CatalogsTranslationApprovalScopeSchema.describe(
            'Selects which translations the review applies to.',
          ),
          target_status: CatalogsTranslationReviewStatusSchema.describe(
            'Desired review decision to apply to the selected translations (approve or reject only).',
          ),
        }),
      )
      .output(CatalogsTranslationApprovalResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(CatalogsCountryLocaleMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'country_to_locales?': type(type(CatalogsCountryLocaleEntrySchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Country -> locales entries supported by the catalog.'),
      }),
    )
    .output(CatalogsCountryLocaleMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalInventoryItemsBatch: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        operations: type(type(LocalInventoryOperationSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .describe('Array of inventory operations. Up to 1000 items per request.'),
      }),
    )
    .output(SupplementalItemsBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalInventoryItemsQuery: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        item_filters: type(type(ItemIdStoreCodePairSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            'Array of local inventory item identifiers. Each item requires an item_id and store_code pair. Up to 1000 items.',
          ),
      }),
    )
    .output(LocalInventoryItemsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdLocalStores: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ids?': type(LocalStoreIdSchema).array(),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(LocalStoreSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalStores: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: type(LocalStoreCreateSchema).array(),
      }),
    )
    .output(
      type(
        type({
          data: type(LocalStoreSchema)
            .or(
              type({
                id: type('string').and(/^\d+$/).describe('The ID of the local store.'),
                exceptions: PinterestLibErrorSchema,
              }),
            )
            .describe('Created/updated resource on success or error details on failure'),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogIdLocalStores: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        ids: type(LocalStoreIdSchema).array(),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(
      type(
        type({
          id: type('string').and(/^\d+$/).describe('The ID of the local store.'),
          status: type(PinterestLibStatus204Schema).or(PinterestLibErrorSchema),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsCatalogIdLocalStores: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        body: type(LocalStoreBatchUpdateSchema).array(),
      }),
    )
    .output(
      type(
        type({
          data: type(LocalStoreSchema)
            .or(
              type({
                id: type('string').and(/^\d+$/).describe('The ID of the local store.'),
                exceptions: PinterestLibErrorSchema,
              }),
            )
            .describe('Created/updated resource on success or error details on failure'),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdSupplementalItemsBatchBatchId: t.procedure
    .input(
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        batch_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(SupplementalItemsBatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
