import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/channels/:countryIsoCode',
    sValidator('param', type({ countryIsoCode: 'string' })),
    sValidator(
      'header',
      type({
        'accept-encoding': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'if-none-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/public/lov/', sValidator('header', type({ 'if-none-match?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/public/lov/:listName',
    sValidator('param', type({ listName: 'string' })),
    sValidator(
      'header',
      type({
        'accept-language?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'if-none-match?': 'string',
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
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/all/:actionName',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
      }),
    ),
    sValidator('json', OptimiseAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bycategory/:catalogCategoryId/:actionName',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        catalogCategoryId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
        ).array(),
      )
        .and(type('unknown[] == 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bychannel/:channelId/:actionName',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        channelId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/byproduct/:productId/:actionName',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
        ).array(),
      )
        .and(type('unknown[] == 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/copy',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', CopyOptimisationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/:actionName',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
      }),
    ),
    sValidator('json', OptimiseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bycategory',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ReportByCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bychannel',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ReportByChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byday',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ReportByDayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byproduct',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ReportByProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        reportFilterId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        reportFilterId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', SaveReportFilterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        reportFilterId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', CreateRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/executions',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        pageNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/run',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', UpdateRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/disable',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/enable',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/movedown',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/moveup',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/run',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/clicks',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 5 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/externalorders',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 5 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/orders',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 5 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/status',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/catalogs/', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/catalogs/beezupColumns', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/catalogs/importations', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/catalogs/:storeId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/autoImport',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/autoImport',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/activate',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/pause',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/resume',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/interval',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ConfigureAutoImportIntervalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/schedules',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ScheduleAutoImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/start',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/catalogColumns',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/catalogColumns/:columnId/rename',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ChangeUserColumnNameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/categories',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'accept-encoding': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/computeExpression',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ComputeExpressionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', CreateCustomColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ChangeCustomColumnExpressionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/rename',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ChangeUserColumnNameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/start',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', StartManualImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/cancel',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ConfigureCatalogColumnCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/ignore',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/map',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', MapBeezUPColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/reattend',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/unmap',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commit',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commitColumns',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/configureRemainingCatalogColumns',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ChangeCustomColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/expression',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/map',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', MapBeezUPColumnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/unmap',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productSampleIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex/customColumns/:columnId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productSampleIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99',
          ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/products/list',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', GetImportationProductsReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/report',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/technicalProgression',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/inputConfiguration',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('query', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/products/list',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', GetProductsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/random',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/:productId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/',
    sValidator(
      'query',
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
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
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/categories',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/configure',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ConfigureCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/disableMapping',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/reenableMapping',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/columnMappings',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ChannelCatalogColumnMappingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/disable',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/enable',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ExclusionFiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache/clear',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/history',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        pageNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 25 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', GetChannelCatalogProductInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/counters',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/export',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('query', type({ format: "'xlsx' | 'csv'" })),
    sValidator('json', GetChannelCatalogProductInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/disable',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ProductOverridesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/:channelColumnId',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        channelColumnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/reenable',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/cost',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', CostSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/general',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', GeneralSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/',
    sValidator(
      'query',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId',
    sValidator(
      'param',
      type({
        channelId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId/categories',
    sValidator(
      'param',
      type({
        channelId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'accept-encoding': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channels/:channelId/columns',
    sValidator(
      'param',
      type({
        channelId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'accept-encoding': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type(BeezUPCommonChannelColumnIdSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/customer/', sValidator('header', type({ 'if-none-match?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/account',
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/activate',
    sValidator(
      'json',
      type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    (c) => { throw new Error('Not implemented') },
  )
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
    sValidator('header', type({ 'if-none-match?': 'string' })),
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
    sValidator('header', type({ 'if-none-match?': 'string' })),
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
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/contracts',
    sValidator('header', type({ 'if-none-match?': 'string' })),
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
    sValidator(
      'param',
      type({
        userId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/invoices',
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/offers',
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/offers', sValidator('json', OfferRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/user/customer/security/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/stores',
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/stores', sValidator('json', CreateStoreRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/stores/:storeId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/customer/stores/:storeId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', UpdateStoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/alerts',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/alerts',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', SaveStoreAlertsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/rights',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/shares',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/shares',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', FriendEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId/shares/:userId',
    sValidator(
      'param',
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        userId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/customer/zendeskToken', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/legacyTracking/channelCatalogs/',
    sValidator(
      'query',
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId/migrate',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/lov/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/lov/:listName',
    sValidator('param', type({ listName: 'string' })),
    sValidator(
      'header',
      type({
        'accept-language?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'if-none-match?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/',
    sValidator(
      'query',
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/history',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'channelCatalogId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
          ),
        publicationTypes: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PublishProducts' | 'PublishOffers' | 'Unpublish' | 'PublishRelationshipsEnum' | 'PublishProductImagesEnum' | 'PublishInventoryEnum' | 'PublishPricingEnum'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/publish',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', PublishCatalogToMarketplaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/properties',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('query', type({ redirectionPageUrl: 'string.url' })),
    sValidator(
      'header',
      type({
        'accept-language?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    sValidator(
      'param',
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', SetChannelCatalogMarketplaceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/',
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/automaticTransitions',
    sValidator(
      'query',
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/automaticTransitions',
    sValidator('json', ConfigureAutomaticTransitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/changeOrders/:changeOrderType',
    sValidator('param', type({ changeOrderType: 'string' })),
    sValidator(
      'query',
      type({
        userName: 'string',
        'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        pageNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 25 & number.integer <= 100',
          ),
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/exportations',
    sValidator('json', ExportOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/harvest',
    sValidator(
      'query',
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/generate',
    sValidator('query', type({ userName: 'string' })),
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
    sValidator('header', type({ 'accept-encoding': 'string' })),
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
      type({ marketplaceTechnicalCode: 'string', accountId: 'string', beezUPOrderUUID: 'string' }),
    ),
    sValidator('query', type({ userName: 'string' })),
    sValidator('json', GenerateOrderInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/preview',
    sValidator(
      'param',
      type({ marketplaceTechnicalCode: 'string', accountId: 'string', beezUPOrderUUID: 'string' }),
    ),
    sValidator('header', type({ 'accept-encoding': 'string' })),
    sValidator('json', PreviewOrderInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/full',
    sValidator(
      'header',
      type({
        'accept-encoding': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    sValidator(
      'query',
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/subscriptions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CreateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/activate',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ActivateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/deactivate',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id/reporting',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/retry',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        beezUPOrderId: 'string.uuid',
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        beezUPOrderId: 'string.uuid',
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        beezUPOrderId: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        beezUPOrderId: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        beezUPOrderId: 'string.uuid',
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        beezUPOrderId: 'string.uuid',
      }),
    ),
    sValidator('json', SetMerchantOrderInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    sValidator(
      'param',
      type({
        marketplaceTechnicalCode: 'string',
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        beezUPOrderId: 'string.uuid',
        changeOrderType: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        userName: 'string',
        'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'if-match': 'string' })),
    sValidator('json', ChangeOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
