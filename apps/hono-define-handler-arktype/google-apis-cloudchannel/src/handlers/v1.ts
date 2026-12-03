import { Hono } from 'hono'
import {
  getV1ProductsHandler,
  getV1AccountListSubscribersHandler,
  postV1AccountRegisterHandler,
  postV1AccountUnregisterHandler,
  getV1CustomerListPurchasableOffersHandler,
  getV1CustomerListPurchasableSkusHandler,
  postV1CustomerProvisionCloudIdentityHandler,
  getV1EntitlementLookupOfferHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameActivateHandler,
  postV1NameCancelHandler,
  postV1NameChangeOfferHandler,
  postV1NameChangeParametersHandler,
  postV1NameChangeRenewalSettingsHandler,
  postV1NameRunHandler,
  postV1NameStartPaidServiceHandler,
  postV1NameSuspendHandler,
  getV1ParentChannelPartnerLinksHandler,
  postV1ParentChannelPartnerLinksHandler,
  getV1ParentChannelPartnerRepricingConfigsHandler,
  postV1ParentChannelPartnerRepricingConfigsHandler,
  getV1ParentCustomerRepricingConfigsHandler,
  postV1ParentCustomerRepricingConfigsHandler,
  getV1ParentCustomersHandler,
  postV1ParentCustomersHandler,
  postV1ParentCustomersImportHandler,
  getV1ParentEntitlementsHandler,
  postV1ParentEntitlementsHandler,
  getV1ParentOffersHandler,
  getV1ParentReportsHandler,
  getV1ParentSkusHandler,
  postV1ParentCheckCloudIdentityAccountsExistHandler,
  getV1ParentListEntitlementChangesHandler,
  postV1ParentListTransferableOffersHandler,
  postV1ParentListTransferableSkusHandler,
  postV1ParentTransferEntitlementsHandler,
  postV1ParentTransferEntitlementsToGoogleHandler,
  postV1ReportJobFetchReportResultsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/products',
    getV1ProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:account:listSubscribers',
    getV1AccountListSubscribersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:account:register',
    postV1AccountRegisterHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:account:unregister',
    postV1AccountUnregisterHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:customer:listPurchasableOffers',
    getV1CustomerListPurchasableOffersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:customer:listPurchasableSkus',
    getV1CustomerListPurchasableSkusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:customer:provisionCloudIdentity',
    postV1CustomerProvisionCloudIdentityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:entitlement:lookupOffer',
    getV1EntitlementLookupOfferHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:activate',
    postV1NameActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:changeOffer',
    postV1NameChangeOfferHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:changeParameters',
    postV1NameChangeParametersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:changeRenewalSettings',
    postV1NameChangeRenewalSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:run',
    postV1NameRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:startPaidService',
    postV1NameStartPaidServiceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:suspend',
    postV1NameSuspendHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/channelPartnerLinks',
    getV1ParentChannelPartnerLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/channelPartnerLinks',
    postV1ParentChannelPartnerLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/channelPartnerRepricingConfigs',
    getV1ParentChannelPartnerRepricingConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/channelPartnerRepricingConfigs',
    postV1ParentChannelPartnerRepricingConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/customerRepricingConfigs',
    getV1ParentCustomerRepricingConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/customerRepricingConfigs',
    postV1ParentCustomerRepricingConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/customers',
    getV1ParentCustomersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/customers',
    postV1ParentCustomersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/customers:import',
    postV1ParentCustomersImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/entitlements',
    getV1ParentEntitlementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/entitlements',
    postV1ParentEntitlementsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/offers',
    getV1ParentOffersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/reports',
    getV1ParentReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/skus',
    getV1ParentSkusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:checkCloudIdentityAccountsExist',
    postV1ParentCheckCloudIdentityAccountsExistHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent:listEntitlementChanges',
    getV1ParentListEntitlementChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:listTransferableOffers',
    postV1ParentListTransferableOffersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:listTransferableSkus',
    postV1ParentListTransferableSkusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:transferEntitlements',
    postV1ParentTransferEntitlementsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:transferEntitlementsToGoogle',
    postV1ParentTransferEntitlementsToGoogleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:reportJob:fetchReportResults',
    postV1ReportJobFetchReportResultsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
