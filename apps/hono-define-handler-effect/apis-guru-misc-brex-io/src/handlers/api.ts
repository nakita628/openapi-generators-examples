import { Hono } from 'hono'
import {
  getApiV1CompanyAnnouncementIdHandler,
  postApiV1CompanyDeepsearchIsinHandler,
  getApiV1CompanyDeepsearchLeiNumberHandler,
  getApiV1CompanyDeepsearchNameCountryNameHandler,
  getApiV1CompanyDeepsearchNumberCountryNumberHandler,
  getApiV1CompanyMonitoringChangeTypesHandler,
  getApiV1CompanyMonitoringListHandler,
  getApiV1CompanyMonitoringListIdHandler,
  postApiV1CompanyMonitoringRegisterIdHandler,
  postApiV1CompanyMonitoringUnregisterIdHandler,
  getApiV1CompanyNotificationListHandler,
  getApiV1CompanyNotificationListIdHandler,
  postApiV1CompanyNotificationRegisterIdHandler,
  postApiV1CompanyNotificationUnregisterIdHandler,
  getApiV1CompanySearchNameCountryNameHandler,
  getApiV1CompanySearchNumberCountryNumberHandler,
  postApiV1CompanySearchCountryHandler,
  getApiV1CompanyIdAnnouncementsHandler,
  getApiV1CompanyIdSuperCountryHandler,
  getApiV1CompanyIdDatasetHandler,
  getApiV1EinVerificationBasicCheckHandler,
  getApiV1EinVerificationComprehensiveCheckHandler,
  getApiV1EinVerificationLookupHandler,
  postApiV1IbanVerificationCheckIbanHandler,
  postApiV1IbanVerificationComprehensiveCheckIbanHandler,
  postApiV1NifVerificationBasicCheckCountryHandler,
  postApiV1NifVerificationComprehensiveCheckCountryHandler,
  getApiV1PepsanctionMonitorListHandler,
  postApiV1PepsanctionMonitorUnregisterIdHandler,
  postApiV1PepsanctionMonitorUpdateIdHandler,
  postApiV1PepsanctionOrderTypeSearchHandler,
  getApiV1PepsanctionRetrieveIdHandler,
  getApiV1ProductAvailabilitySkuSubjectIdHandler,
  getApiV1ProductCatalogCountryHandler,
  getApiV1ProductNotifierNotifierIdHandler,
  postApiV1ProductNotifierOrderIdTypeUriHandler,
  postApiV1ProductOrderConciergeHandler,
  postApiV1ProductOrderUboHandler,
  postApiV1ProductOrderSkuOptionSubjectIdHandler,
  postApiV1ProductOrderSkuSubjectIdHandler,
  getApiV1ProductSearchSubjectIdHandler,
  getApiV1ProductStatusOrderIdHandler,
  postApiV1ProductUpdateActionOrderIdHandler,
  getApiV1ProductOrderIdHandler,
  getApiV1SystemCountriesHandler,
  getApiV1SystemHealthHandler,
  getApiV1SystemPricelistHandler,
  getApiV1TinVerificationBasicCheckHandler,
  getApiV1TinVerificationComprehensiveCheckHandler,
  getApiV1TinVerificationNameLookupHandler,
  postApiV1VatVerificationBasicCheckCountryHandler,
  postApiV1VatVerificationComprehensiveCheckCountryHandler,
  postApiV1VatVerificationLeveltwoCheckCountryHandler,
  postApiV1VatVerificationLookupCountryHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/company/announcement/:id',
    getApiV1CompanyAnnouncementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company/deepsearch/isin',
    postApiV1CompanyDeepsearchIsinHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/deepsearch/lei/:number',
    getApiV1CompanyDeepsearchLeiNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/deepsearch/name/:country/:name',
    getApiV1CompanyDeepsearchNameCountryNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/deepsearch/number/:country/:number',
    getApiV1CompanyDeepsearchNumberCountryNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/monitoring/changeTypes',
    getApiV1CompanyMonitoringChangeTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/monitoring/list',
    getApiV1CompanyMonitoringListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/monitoring/list/:id',
    getApiV1CompanyMonitoringListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company/monitoring/register/:id',
    postApiV1CompanyMonitoringRegisterIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company/monitoring/unregister/:id',
    postApiV1CompanyMonitoringUnregisterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/notification/list',
    getApiV1CompanyNotificationListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/notification/list/:id',
    getApiV1CompanyNotificationListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company/notification/register/:id',
    postApiV1CompanyNotificationRegisterIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company/notification/unregister/:id',
    postApiV1CompanyNotificationUnregisterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/search/name/:country/:name',
    getApiV1CompanySearchNameCountryNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/search/number/:country/:number',
    getApiV1CompanySearchNumberCountryNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company/search/:country',
    postApiV1CompanySearchCountryHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/:id/announcements',
    getApiV1CompanyIdAnnouncementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/:id/super/:country',
    getApiV1CompanyIdSuperCountryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/:id/:dataset',
    getApiV1CompanyIdDatasetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/ein-verification/basic-check',
    getApiV1EinVerificationBasicCheckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/ein-verification/comprehensive-check',
    getApiV1EinVerificationComprehensiveCheckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/ein-verification/lookup',
    getApiV1EinVerificationLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/iban-verification/check-iban',
    postApiV1IbanVerificationCheckIbanHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/iban-verification/comprehensive-check-iban',
    postApiV1IbanVerificationComprehensiveCheckIbanHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/nif-verification/basic-check/:country',
    postApiV1NifVerificationBasicCheckCountryHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/nif-verification/comprehensive-check/:country',
    postApiV1NifVerificationComprehensiveCheckCountryHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/pepsanction/monitor/list',
    getApiV1PepsanctionMonitorListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/pepsanction/monitor/unregister/:id',
    postApiV1PepsanctionMonitorUnregisterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/pepsanction/monitor/update/:id',
    postApiV1PepsanctionMonitorUpdateIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/pepsanction/order/:type/:search',
    postApiV1PepsanctionOrderTypeSearchHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/pepsanction/retrieve/:id',
    getApiV1PepsanctionRetrieveIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/product/availability/:sku/:subjectId',
    getApiV1ProductAvailabilitySkuSubjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/product/catalog/:country',
    getApiV1ProductCatalogCountryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/product/notifier/:notifierId',
    getApiV1ProductNotifierNotifierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/product/notifier/:orderId/:type/:uri',
    postApiV1ProductNotifierOrderIdTypeUriHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/product/order/concierge',
    postApiV1ProductOrderConciergeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/product/order/ubo',
    postApiV1ProductOrderUboHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/product/order/:sku/:option/:subjectId',
    postApiV1ProductOrderSkuOptionSubjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/product/order/:sku/:subjectId',
    postApiV1ProductOrderSkuSubjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/product/search/:subjectId',
    getApiV1ProductSearchSubjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/product/status/:orderId',
    getApiV1ProductStatusOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/product/update/:action/:orderId',
    postApiV1ProductUpdateActionOrderIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/product/:orderId',
    getApiV1ProductOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/countries',
    getApiV1SystemCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/health',
    getApiV1SystemHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/pricelist',
    getApiV1SystemPricelistHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tin-verification/basic-check',
    getApiV1TinVerificationBasicCheckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tin-verification/comprehensive-check',
    getApiV1TinVerificationComprehensiveCheckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tin-verification/name-lookup',
    getApiV1TinVerificationNameLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/vat-verification/basic-check/:country',
    postApiV1VatVerificationBasicCheckCountryHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/vat-verification/comprehensive-check/:country',
    postApiV1VatVerificationComprehensiveCheckCountryHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/vat-verification/leveltwo-check/:country',
    postApiV1VatVerificationLeveltwoCheckCountryHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/vat-verification/lookup/:country',
    postApiV1VatVerificationLookupCountryHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
