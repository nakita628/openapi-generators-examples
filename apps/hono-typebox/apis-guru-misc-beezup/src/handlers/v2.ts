import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BeezUPCommonChannelColumnIdSchema,
  BeezUPCommonEmailSchema,
  ActivateSubscriptionRequestSchema,
  AddChannelCatalogRequestSchema,
  ChangeCustomColumnExpressionRequestSchema,
  ChangeCustomColumnRequestSchema,
  ChangeEmailRequestSchema,
  ChangeOrderListRequestSchema,
  ChangeOrderRequestSchema,
  ChangePasswordRequestSchema,
  ChangeUserColumnNameRequestSchema,
  ChannelCatalogColumnMappingListSchema,
  ChannelCatalogProductByChannelCatalogRequestSchema,
  ClearMerchantOrderInfoListRequestSchema,
  CompanyInfoSchema,
  ComputeExpressionRequestSchema,
  ConfigureAutoImportIntervalRequestSchema,
  ConfigureAutomaticTransitionRequestSchema,
  ConfigureCatalogColumnCatalogRequestSchema,
  ConfigureCategoryRequestSchema,
  CopyOptimisationRequestSchema,
  CostSettingsSchema,
  CreateContractSchema,
  CreateCustomColumnRequestSchema,
  CreateRuleRequestSchema,
  CreateStoreRequestSchema,
  CreateSubscriptionRequestSchema,
  CreditCardInfoSchema,
  ExclusionFiltersSchema,
  ExportOrderListRequestSchema,
  FriendEmailSchema,
  GeneralSettingsSchema,
  GenerateBatchOrderInvoiceRequestSchema,
  GenerateOrderInvoiceRequestSchema,
  GetChannelCatalogProductInfoListRequestSchema,
  GetImportationProductsReportRequestSchema,
  GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema,
  GetProductsRequestSchema,
  LoginRequestSchema,
  MapBeezUPColumnRequestSchema,
  OfferRequestSchema,
  OptimiseAllRequestSchema,
  OptimiseRequestSchema,
  OrderInvoiceDesignSettingsSchema,
  OrderInvoiceGeneralSettingsSchema,
  OrderListRequestSchema,
  PersonalInfoSchema,
  PreviewOrderInvoiceRequestSchema,
  ProductOverridesSchema,
  ProfilePictureInfoSchema,
  PublishCatalogToMarketplaceRequestSchema,
  RegisterRequestSchema,
  ReportByCategoryRequestSchema,
  ReportByChannelRequestSchema,
  ReportByDayRequestSchema,
  ReportByProductRequestSchema,
  SaveReportFilterRequestSchema,
  SaveStoreAlertsRequestSchema,
  ScheduleAutoImportRequestSchema,
  SetChannelCatalogMarketplaceSettingsRequestSchema,
  SetMerchantOrderInfoListRequestSchema,
  SetMerchantOrderInfoRequestSchema,
  StartManualImportRequestSchema,
  TerminateContractSchema,
  UpdateRuleRequestSchema,
  UpdateStoreRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/public/channels/',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/channels/:countryIsoCode',
    tbValidator('param', Type.Object({ countryIsoCode: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'accept-encoding': Type.Array(Type.String()),
        'if-none-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/lov/',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/lov/:listName',
    tbValidator('param', Type.Object({ listName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.Array(Type.String())),
        'if-none-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/public/security/login', tbValidator('json', LoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/public/security/lostpassword', tbValidator('json', BeezUPCommonEmailSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/public/security/register', tbValidator('json', RegisterRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/user/analytics/', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/analytics/reports/byday',
    tbValidator('json', ReportByDayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/analytics/tracking/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/analytics/:storeId',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/all/:actionName',
    tbValidator(
      'param',
      Type.Object({
        storeId: Type.String(),
        actionName: Type.Union([Type.Literal('reenable'), Type.Literal('disable')]),
      }),
    ),
    tbValidator('json', OptimiseAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bycategory/:catalogCategoryId/:actionName',
    tbValidator(
      'param',
      Type.Object({
        storeId: Type.String(),
        catalogCategoryId: Type.String(),
        actionName: Type.Union([Type.Literal('reenable'), Type.Literal('disable')]),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 1,
        uniqueItems: true,
        examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bychannel/:channelId/:actionName',
    tbValidator(
      'param',
      Type.Object({
        storeId: Type.String(),
        channelId: Type.String(),
        actionName: Type.Union([Type.Literal('reenable'), Type.Literal('disable')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/byproduct/:productId/:actionName',
    tbValidator(
      'param',
      Type.Object({
        storeId: Type.String(),
        productId: Type.String(),
        actionName: Type.Union([Type.Literal('reenable'), Type.Literal('disable')]),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 1,
        uniqueItems: true,
        examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/copy',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', CopyOptimisationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/:actionName',
    tbValidator(
      'param',
      Type.Object({
        storeId: Type.String(),
        actionName: Type.Union([Type.Literal('reenable'), Type.Literal('disable')]),
      }),
    ),
    tbValidator('json', OptimiseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bycategory',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', ReportByCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bychannel',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', ReportByChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byday',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', ReportByDayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byproduct',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', ReportByProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    tbValidator('param', Type.Object({ storeId: Type.String(), reportFilterId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    tbValidator('param', Type.Object({ storeId: Type.String(), reportFilterId: Type.String() })),
    tbValidator('json', SaveReportFilterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    tbValidator('param', Type.Object({ storeId: Type.String(), reportFilterId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', CreateRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/executions',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v2/user/analytics/:storeId/rules/run',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    tbValidator('param', Type.Object({ storeId: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    tbValidator('param', Type.Object({ storeId: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    tbValidator('param', Type.Object({ storeId: Type.String(), ruleId: Type.String() })),
    tbValidator('json', UpdateRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/disable',
    tbValidator('param', Type.Object({ storeId: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/enable',
    tbValidator('param', Type.Object({ storeId: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/movedown',
    tbValidator('param', Type.Object({ storeId: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/moveup',
    tbValidator('param', Type.Object({ storeId: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/run',
    tbValidator('param', Type.Object({ storeId: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/clicks',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 5,
                () => 'must be >= 5',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v2/user/analytics/:storeId/tracking/externalorders',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 5,
                () => 'must be >= 5',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v2/user/analytics/:storeId/tracking/orders',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 5,
                () => 'must be >= 5',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v2/user/analytics/:storeId/tracking/status',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/catalogs/', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/catalogs/beezupColumns', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/catalogs/importations', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/catalogs/:storeId',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/autoImport',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/autoImport',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/activate',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/pause',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/resume',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/interval',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', ConfigureAutoImportIntervalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/schedules',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', ScheduleAutoImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/start',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/catalogColumns',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/catalogColumns/:columnId/rename',
    tbValidator('param', Type.Object({ storeId: Type.String(), columnId: Type.String() })),
    tbValidator('json', ChangeUserColumnNameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/categories',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('header', Type.Object({ 'accept-encoding': Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/computeExpression',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', ComputeExpressionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    tbValidator('param', Type.Object({ storeId: Type.String(), columnId: Type.String() })),
    tbValidator('json', CreateCustomColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    tbValidator('param', Type.Object({ storeId: Type.String(), columnId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    tbValidator('param', Type.Object({ storeId: Type.String(), columnId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    tbValidator('param', Type.Object({ storeId: Type.String(), columnId: Type.String() })),
    tbValidator('json', ChangeCustomColumnExpressionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/rename',
    tbValidator('param', Type.Object({ storeId: Type.String(), columnId: Type.String() })),
    tbValidator('json', ChangeUserColumnNameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/start',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', StartManualImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/cancel',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    tbValidator('json', ConfigureCatalogColumnCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/ignore',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/map',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    tbValidator('json', MapBeezUPColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/reattend',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/unmap',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commit',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commitColumns',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/configureRemainingCatalogColumns',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    tbValidator('json', ChangeCustomColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/expression',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/map',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    tbValidator('json', MapBeezUPColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/unmap',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String(), executionId: Type.String(), columnId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex',
    tbValidator(
      'param',
      Type.Object({
        storeId: Type.String(),
        executionId: Type.String(),
        productSampleIndex: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 99,
            () => 'must be <= 99',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex/customColumns/:columnId',
    tbValidator(
      'param',
      Type.Object({
        storeId: Type.String(),
        executionId: Type.String(),
        productSampleIndex: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 99,
            () => 'must be <= 99',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        columnId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/products/list',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    tbValidator('json', GetImportationProductsReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/report',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/technicalProgression',
    tbValidator('param', Type.Object({ storeId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/inputConfiguration',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('query', Type.Object({ sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/products/list',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', GetProductsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/random',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/:productId',
    tbValidator('param', Type.Object({ storeId: Type.String(), productId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/',
    tbValidator('query', Type.Object({ storeId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/channelCatalogs/', tbValidator('json', AddChannelCatalogRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/user/channelCatalogs/filterOperators', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/channelCatalogs/products',
    tbValidator('json', ChannelCatalogProductByChannelCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/categories',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/configure',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator('json', ConfigureCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/disableMapping',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/reenableMapping',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/columnMappings',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator('json', ChannelCatalogColumnMappingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/disable',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/enable',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator('json', ExclusionFiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache/clear',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/history',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pageSize: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 25,
              () => 'must be >= 25',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator('json', GetChannelCatalogProductInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/counters',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/export',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ format: Type.Union([Type.Literal('xlsx'), Type.Literal('csv')]) }),
    ),
    tbValidator('json', GetChannelCatalogProductInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId',
    tbValidator(
      'param',
      Type.Object({ channelCatalogId: Type.String(), productId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/disable',
    tbValidator(
      'param',
      Type.Object({ channelCatalogId: Type.String(), productId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides',
    tbValidator(
      'param',
      Type.Object({ channelCatalogId: Type.String(), productId: Type.String() }),
    ),
    tbValidator('json', ProductOverridesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    tbValidator(
      'param',
      Type.Object({ channelCatalogId: Type.String(), productId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    tbValidator(
      'param',
      Type.Object({ channelCatalogId: Type.String(), productId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/:channelColumnId',
    tbValidator(
      'param',
      Type.Object({
        channelCatalogId: Type.String(),
        productId: Type.String(),
        channelColumnId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/reenable',
    tbValidator(
      'param',
      Type.Object({ channelCatalogId: Type.String(), productId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/cost',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator('json', CostSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/general',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator('json', GeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/',
    tbValidator('query', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId/categories',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    tbValidator('header', Type.Object({ 'accept-encoding': Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channels/:channelId/columns',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    tbValidator('header', Type.Object({ 'accept-encoding': Type.Array(Type.String()) })),
    tbValidator('json', Type.Array(BeezUPCommonChannelColumnIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/account',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/account/activate', tbValidator('json', Type.String()), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/customer/account/changeEmail',
    tbValidator('json', ChangeEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/changePassword',
    tbValidator('json', ChangePasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/user/customer/account/companyInfo', tbValidator('json', CompanyInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/account/creditCardInfo',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/creditCardInfo',
    tbValidator('json', CreditCardInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/user/customer/account/personalInfo', tbValidator('json', PersonalInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/account/profilePictureInfo',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/profilePictureInfo',
    tbValidator('json', ProfilePictureInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/account/resendEmailActivation', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/billingPeriods',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/contracts',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/contracts', tbValidator('json', CreateContractSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/customer/contracts/current/disableAutoRenewal',
    tbValidator('json', TerminateContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/contracts/current/reenableAutoRenewal', (c) => { throw new Error('Not implemented') })
  .delete('/v2/user/customer/contracts/next', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/friends/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/invoices',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/offers',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/offers', tbValidator('json', OfferRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/user/customer/security/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/stores',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/stores', tbValidator('json', CreateStoreRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/stores/:storeId',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/customer/stores/:storeId',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/alerts',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/alerts',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', SaveStoreAlertsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/rights',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/shares',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/shares',
    tbValidator('param', Type.Object({ storeId: Type.String() })),
    tbValidator('json', FriendEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId/shares/:userId',
    tbValidator('param', Type.Object({ storeId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/customer/zendeskToken', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/legacyTracking/channelCatalogs/',
    tbValidator('query', Type.Object({ storeId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId/migrate',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/lov/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/lov/:listName',
    tbValidator('param', Type.Object({ listName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.Array(Type.String())),
        'if-none-match': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/',
    tbValidator('query', Type.Object({ storeId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/history',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        channelCatalogId: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        publicationTypes: Type.Array(
          Type.Union([
            Type.Literal('PublishProducts'),
            Type.Literal('PublishOffers'),
            Type.Literal('Unpublish'),
            Type.Literal('PublishRelationshipsEnum'),
            Type.Literal('PublishProductImagesEnum'),
            Type.Literal('PublishInventoryEnum'),
            Type.Literal('PublishPricingEnum'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/publish',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PublishCatalogToMarketplaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/properties',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator('query', Type.Object({ redirectionPageUrl: Type.String({ format: 'uri' }) })),
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    tbValidator('param', Type.Object({ channelCatalogId: Type.String() })),
    tbValidator('json', SetChannelCatalogMarketplaceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/',
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/automaticTransitions',
    tbValidator('query', Type.Object({ storeId: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/automaticTransitions',
    tbValidator('json', ConfigureAutomaticTransitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/changeOrders/:changeOrderType',
    tbValidator('param', Type.Object({ changeOrderType: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userName: Type.String(),
        testMode: Type.Optional(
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
    tbValidator('json', ChangeOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/clearMerchantOrderInfos',
    tbValidator('json', ClearMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/setMerchantOrderInfos',
    tbValidator('json', SetMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/exportations',
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pageSize: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 25,
              () => 'must be >= 25',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        storeId: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/exportations',
    tbValidator('json', ExportOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/harvest',
    tbValidator('query', Type.Object({ storeId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/generate',
    tbValidator('query', Type.Object({ userName: Type.String() })),
    tbValidator('json', GenerateBatchOrderInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/getPdfInvoice',
    tbValidator('json', GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/invoices/settings/design', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/design',
    tbValidator('json', OrderInvoiceDesignSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/settings/design/preview',
    tbValidator('header', Type.Object({ 'accept-encoding': Type.String() })),
    tbValidator('json', OrderInvoiceDesignSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/invoices/settings/general', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/general',
    tbValidator('json', OrderInvoiceGeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/generate',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Type.String(),
        beezUPOrderUUID: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ userName: Type.String() })),
    tbValidator('json', GenerateOrderInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/preview',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Type.String(),
        beezUPOrderUUID: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'accept-encoding': Type.String() })),
    tbValidator('json', PreviewOrderInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/full',
    tbValidator('header', Type.Object({ 'accept-encoding': Type.Array(Type.String()) })),
    tbValidator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/light',
    tbValidator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/status',
    tbValidator('query', Type.Object({ storeId: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/subscriptions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CreateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/activate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ActivateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/deactivate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id/reporting',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v2/user/marketplaces/orders/subscriptions/:id/retry',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', SetMerchantOrderInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    tbValidator(
      'param',
      Type.Object({
        marketplaceTechnicalCode: Type.String(),
        accountId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        beezUPOrderId: Type.String({ format: 'uuid' }),
        changeOrderType: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        userName: Type.String(),
        testMode: Type.Optional(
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
    tbValidator('header', Type.Object({ 'if-match': Type.String() })),
    tbValidator('json', ChangeOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
