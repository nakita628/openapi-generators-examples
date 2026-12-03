import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/channels/:countryIsoCode',
    sValidator('param', z.object({ countryIsoCode: z.string() })),
    sValidator(
      'header',
      z.object({
        'accept-encoding': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/lov/',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/lov/:listName',
    sValidator('param', z.object({ listName: z.string() })),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/public/security/login', sValidator('json', LoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/public/security/lostpassword', sValidator('json', BeezUPCommonEmailSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/public/security/register', sValidator('json', RegisterRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/user/analytics/', (c) => { throw new Error('Not implemented') })
  .post('/v2/user/analytics/reports/byday', sValidator('json', ReportByDayRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/user/analytics/tracking/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/analytics/:storeId',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/all/:actionName',
    sValidator(
      'param',
      z.object({ storeId: z.guid(), actionName: z.enum(['reenable', 'disable']) }),
    ),
    sValidator('json', OptimiseAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bycategory/:catalogCategoryId/:actionName',
    sValidator(
      'param',
      z.object({
        storeId: z.guid(),
        catalogCategoryId: z.guid(),
        actionName: z.enum(['reenable', 'disable']),
      }),
    ),
    sValidator(
      'json',
      z
        .array(z.guid())
        .length(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bychannel/:channelId/:actionName',
    sValidator(
      'param',
      z.object({
        storeId: z.guid(),
        channelId: z.guid(),
        actionName: z.enum(['reenable', 'disable']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/byproduct/:productId/:actionName',
    sValidator(
      'param',
      z.object({
        storeId: z.guid(),
        productId: z.guid(),
        actionName: z.enum(['reenable', 'disable']),
      }),
    ),
    sValidator(
      'json',
      z
        .array(z.guid())
        .length(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/copy',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', CopyOptimisationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/:actionName',
    sValidator(
      'param',
      z.object({ storeId: z.guid(), actionName: z.enum(['reenable', 'disable']) }),
    ),
    sValidator('json', OptimiseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bycategory',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', ReportByCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bychannel',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', ReportByChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byday',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', ReportByDayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byproduct',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', ReportByProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator('param', z.object({ storeId: z.guid(), reportFilterId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator('param', z.object({ storeId: z.guid(), reportFilterId: z.guid() })),
    sValidator('json', SaveReportFilterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator('param', z.object({ storeId: z.guid(), reportFilterId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', CreateRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/executions',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(100),
          )
          .default(10),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/run',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator('param', z.object({ storeId: z.guid(), ruleId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator('param', z.object({ storeId: z.guid(), ruleId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator('param', z.object({ storeId: z.guid(), ruleId: z.guid() })),
    sValidator('json', UpdateRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/disable',
    sValidator('param', z.object({ storeId: z.guid(), ruleId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/enable',
    sValidator('param', z.object({ storeId: z.guid(), ruleId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/movedown',
    sValidator('param', z.object({ storeId: z.guid(), ruleId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/moveup',
    sValidator('param', z.object({ storeId: z.guid(), ruleId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/run',
    sValidator('param', z.object({ storeId: z.guid(), ruleId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/clicks',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(5).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/externalorders',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(5).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/orders',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(5).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/status',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/catalogs/', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/catalogs/beezupColumns', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/catalogs/importations', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/catalogs/:storeId',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/autoImport',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/autoImport',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/activate',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/pause',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/resume',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/interval',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', ConfigureAutoImportIntervalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/schedules',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', ScheduleAutoImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/start',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/catalogColumns',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/catalogColumns/:columnId/rename',
    sValidator('param', z.object({ storeId: z.guid(), columnId: z.guid() })),
    sValidator('json', ChangeUserColumnNameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/categories',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator(
      'header',
      z.object({
        'accept-encoding': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/computeExpression',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', ComputeExpressionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    sValidator('param', z.object({ storeId: z.guid(), columnId: z.guid() })),
    sValidator('json', CreateCustomColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    sValidator('param', z.object({ storeId: z.guid(), columnId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    sValidator('param', z.object({ storeId: z.guid(), columnId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    sValidator('param', z.object({ storeId: z.guid(), columnId: z.guid() })),
    sValidator('json', ChangeCustomColumnExpressionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/rename',
    sValidator('param', z.object({ storeId: z.guid(), columnId: z.guid() })),
    sValidator('json', ChangeUserColumnNameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/start',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', StartManualImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/cancel',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    sValidator('json', ConfigureCatalogColumnCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/ignore',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/map',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    sValidator('json', MapBeezUPColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/reattend',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/unmap',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commit',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commitColumns',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/configureRemainingCatalogColumns',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    sValidator('json', ChangeCustomColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/expression',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/map',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    sValidator('json', MapBeezUPColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/unmap',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex',
    sValidator(
      'param',
      z.object({
        storeId: z.guid(),
        executionId: z.guid(),
        productSampleIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(99),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex/customColumns/:columnId',
    sValidator(
      'param',
      z.object({
        storeId: z.guid(),
        executionId: z.guid(),
        productSampleIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(99),
        ),
        columnId: z.guid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/products/list',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    sValidator('json', GetImportationProductsReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/report',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/technicalProgression',
    sValidator('param', z.object({ storeId: z.guid(), executionId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/inputConfiguration',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('query', z.object({ sku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/products/list',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', GetProductsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/random',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/:productId',
    sValidator('param', z.object({ storeId: z.guid(), productId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/',
    sValidator('query', z.object({ storeId: z.guid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/channelCatalogs/', sValidator('json', AddChannelCatalogRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/user/channelCatalogs/filterOperators', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/channelCatalogs/products',
    sValidator('json', ChannelCatalogProductByChannelCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/categories',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/configure',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('json', ConfigureCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/disableMapping',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/reenableMapping',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/columnMappings',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('json', ChannelCatalogColumnMappingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/disable',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/enable',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('json', ExclusionFiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache/clear',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/history',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
        pageSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(25).max(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('json', GetChannelCatalogProductInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/counters',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/export',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('query', z.object({ format: z.enum(['xlsx', 'csv']) })),
    sValidator('json', GetChannelCatalogProductInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId',
    sValidator('param', z.object({ channelCatalogId: z.guid(), productId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/disable',
    sValidator('param', z.object({ channelCatalogId: z.guid(), productId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides',
    sValidator('param', z.object({ channelCatalogId: z.guid(), productId: z.guid() })),
    sValidator('json', ProductOverridesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    sValidator('param', z.object({ channelCatalogId: z.guid(), productId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    sValidator('param', z.object({ channelCatalogId: z.guid(), productId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/:channelColumnId',
    sValidator(
      'param',
      z.object({ channelCatalogId: z.guid(), productId: z.guid(), channelColumnId: z.guid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/reenable',
    sValidator('param', z.object({ channelCatalogId: z.guid(), productId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/cost',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('json', CostSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/general',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('json', GeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/channels/', sValidator('query', z.object({ storeId: z.guid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/channels/:channelId',
    sValidator('param', z.object({ channelId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId/categories',
    sValidator('param', z.object({ channelId: z.guid() })),
    sValidator(
      'header',
      z.object({
        'accept-encoding': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channels/:channelId/columns',
    sValidator('param', z.object({ channelId: z.guid() })),
    sValidator(
      'header',
      z.object({
        'accept-encoding': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('json', z.array(BeezUPCommonChannelColumnIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/account',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/account/activate', sValidator('json', z.guid()), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/customer/account/changeEmail',
    sValidator('json', ChangeEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/changePassword',
    sValidator('json', ChangePasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/user/customer/account/companyInfo', sValidator('json', CompanyInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/account/creditCardInfo',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/creditCardInfo',
    sValidator('json', CreditCardInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/user/customer/account/personalInfo', sValidator('json', PersonalInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/account/profilePictureInfo',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/profilePictureInfo',
    sValidator('json', ProfilePictureInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/account/resendEmailActivation', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/billingPeriods',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/contracts',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/contracts', sValidator('json', CreateContractSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/customer/contracts/current/disableAutoRenewal',
    sValidator('json', TerminateContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/contracts/current/reenableAutoRenewal', (c) => { throw new Error('Not implemented') })
  .delete('/v2/user/customer/contracts/next', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/friends/:userId',
    sValidator('param', z.object({ userId: z.guid() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/invoices',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/offers',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/offers', sValidator('json', OfferRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/user/customer/security/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/stores',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/stores', sValidator('json', CreateStoreRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/stores/:storeId',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/customer/stores/:storeId',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/alerts',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/alerts',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', SaveStoreAlertsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/rights',
    sValidator('param', z.object({ storeId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/shares',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/shares',
    sValidator('param', z.object({ storeId: z.guid() })),
    sValidator('json', FriendEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId/shares/:userId',
    sValidator('param', z.object({ storeId: z.guid(), userId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/customer/zendeskToken', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/legacyTracking/channelCatalogs/',
    sValidator('query', z.object({ storeId: z.guid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId/migrate',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/lov/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/lov/:listName',
    sValidator('param', z.object({ listName: z.string() })),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/',
    sValidator('query', z.object({ storeId: z.guid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/history',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        channelCatalogId: z.guid().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10).max(100),
          )
          .default(10)
          .exactOptional(),
        publicationTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'PublishProducts',
              'PublishOffers',
              'Unpublish',
              'PublishRelationshipsEnum',
              'PublishProductImagesEnum',
              'PublishInventoryEnum',
              'PublishPricingEnum',
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/publish',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', PublishCatalogToMarketplaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/properties',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('query', z.object({ redirectionPageUrl: z.url() })),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    sValidator('param', z.object({ channelCatalogId: z.guid() })),
    sValidator('json', SetChannelCatalogMarketplaceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/',
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/automaticTransitions',
    sValidator('query', z.object({ storeId: z.guid().exactOptional() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/automaticTransitions',
    sValidator('json', ConfigureAutomaticTransitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/changeOrders/:changeOrderType',
    sValidator('param', z.object({ changeOrderType: z.string() })),
    sValidator(
      'query',
      z.object({ userName: z.string(), testMode: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', ChangeOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/clearMerchantOrderInfos',
    sValidator('json', ClearMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/setMerchantOrderInfos',
    sValidator('json', SetMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/exportations',
    sValidator(
      'query',
      z.object({
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
        pageSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(25).max(100),
        ),
        storeId: z.guid(),
      }),
    ),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/exportations',
    sValidator('json', ExportOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/harvest',
    sValidator('query', z.object({ storeId: z.guid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/generate',
    sValidator('query', z.object({ userName: z.string() })),
    sValidator('json', GenerateBatchOrderInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/getPdfInvoice',
    sValidator('json', GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/invoices/settings/design', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/design',
    sValidator('json', OrderInvoiceDesignSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/settings/design/preview',
    sValidator('header', z.object({ 'accept-encoding': z.string() })),
    sValidator('json', OrderInvoiceDesignSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/invoices/settings/general', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/general',
    sValidator('json', OrderInvoiceGeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/generate',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.string(),
        beezUPOrderUUID: z.string(),
      }),
    ),
    sValidator('query', z.object({ userName: z.string() })),
    sValidator('json', GenerateOrderInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/preview',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.string(),
        beezUPOrderUUID: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'accept-encoding': z.string() })),
    sValidator('json', PreviewOrderInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/full',
    sValidator(
      'header',
      z.object({
        'accept-encoding': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/light',
    sValidator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/status',
    sValidator('query', z.object({ storeId: z.guid().exactOptional() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/subscriptions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CreateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/activate',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ActivateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/deactivate',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id/reporting',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/retry',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
      }),
    ),
    sValidator('json', SetMerchantOrderInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    sValidator(
      'param',
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        beezUPOrderId: z.uuid(),
        changeOrderType: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ userName: z.string(), testMode: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('header', z.object({ 'if-match': z.string() })),
    sValidator('json', ChangeOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
