import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/available_filter_values',
    tbValidator(
      'query',
      Type.Object({
        catalog_id: Type.String({ pattern: '^\\d+$' }),
        feed_id: Type.Optional(Type.String({ pattern: '^\\d+$' })),
        country: Type.Optional(CountrySchema),
        language: Type.Optional(CatalogsLocaleSchema),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds',
    tbValidator(
      'query',
      Type.Object({
        catalog_id: Type.Optional(Type.String({ pattern: '^\\d+$' })),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/feeds',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsFeedCreateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds/:feed_id',
    tbValidator('param', Type.Object({ feed_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/feeds/:feed_id',
    tbValidator('param', Type.Object({ feed_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/feeds/:feed_id',
    tbValidator('param', Type.Object({ feed_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsFeedUpdateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/feeds/:feed_id/ingest',
    tbValidator('param', Type.Object({ feed_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/feeds/:feed_id/processing_results',
    tbValidator('param', Type.Object({ feed_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/items',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/items/batch',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsItemsBatchPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/items/batch/:batch_id',
    tbValidator('param', Type.Object({ batch_id: PinterestLibIntegerFormatTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/processing_results/:processing_result_id/item_issues',
    tbValidator('param', Type.Object({ processing_result_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        item_numbers: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        item_validation_issue: Type.Optional(CatalogsItemValidationIssueSchema),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 1, maxItems: 1000 },
          ),
        ),
        feed_id: Type.Optional(Type.String({ pattern: '^\\d+$' })),
        catalog_id: Type.Optional(Type.String({ pattern: '^\\d+$' })),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/product_groups',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsProductGroupsCreateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/product_groups/multiple',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsProductGroupsCreateManyRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/product_groups/multiple',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { minItems: 1, maxItems: 1000 },
        ),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id',
    tbValidator('param', Type.Object({ product_group_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/product_groups/:product_group_id',
    tbValidator('param', Type.Object({ product_group_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/product_groups/:product_group_id',
    tbValidator('param', Type.Object({ product_group_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsProductGroupsUpdateRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id/product_counts',
    tbValidator('param', Type.Object({ product_group_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/product_groups/:product_group_id/products',
    tbValidator('param', Type.Object({ product_group_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        pin_metrics: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/products/get_by_product_group_filters',
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        pin_metrics: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', CatalogsListProductsByFilterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/reports',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/reports',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsReportParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/reports/stats',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        parameters: CatalogsReportStatsParametersSchema,
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/supplemental_feeds',
    tbValidator(
      'query',
      Type.Object({
        catalog_id: Type.String({ pattern: '^\\d+$' }),
        type: Type.Optional(CatalogsSupplementalFeedTypeSchema),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/supplemental_feeds',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsSupplementalFeedCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/supplemental_feeds/:feed_id',
    tbValidator('param', Type.Object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/supplemental_feeds/:feed_id',
    tbValidator('param', Type.Object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/supplemental_feeds/:feed_id',
    tbValidator('param', Type.Object({ feed_id: PinterestLibIntegerFormatTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsSupplementalFeedUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:catalog_id',
    tbValidator('param', Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsAutoLocalizationConfigCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    tbValidator(
      'param',
      Type.Object({
        catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }),
        auto_localization_config_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id',
    tbValidator(
      'param',
      Type.Object({
        catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }),
        auto_localization_config_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsAutoLocalizationConfigUpdateRequestUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations',
    tbValidator(
      'param',
      Type.Object({
        catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }),
        auto_localization_config_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        target_locales: Type.Optional(Type.Array(CatalogsLocaleSchema)),
        status: Type.Optional(CatalogsTranslationItemStatusSchema),
        merchant_item_id: Type.Optional(Type.String()),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/auto_localization_configs/:auto_localization_config_id/translations/review',
    tbValidator(
      'param',
      Type.Object({
        catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }),
        auto_localization_config_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsTranslationApprovalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/country_locale_mapping',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalog_id/country_locale_mapping',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', CatalogsCountryLocaleMappingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalog_id/country_locale_mapping',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/batch',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', LocalInventoryItemsBatchCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_inventory_items/query',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', LocalInventoryItemsGetCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/local_stores',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.Array(LocalStoreIdSchema)),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalog_id/local_stores',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', Type.Array(LocalStoreCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalog_id/local_stores',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(LocalStoreIdSchema),
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:catalog_id/local_stores',
    tbValidator(
      'param',
      Type.Object({ catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', Type.Array(LocalStoreBatchUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalog_id/supplemental_items/batch/:batch_id',
    tbValidator(
      'param',
      Type.Object({
        catalog_id: Type.String({ pattern: '^\\d+$', maxLength: 19 }),
        batch_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
