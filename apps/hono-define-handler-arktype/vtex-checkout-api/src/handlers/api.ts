import { Hono } from 'hono'
import {
  postApiCheckoutPubGatewayCallbackOrderGroupHandler,
  getApiCheckoutPubOrderFormHandler,
  getApiCheckoutPubOrderFormOrderFormIdHandler,
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataHandler,
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataHandler,
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataHandler,
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataHandler,
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataHandler,
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataHandler,
  postApiCheckoutPubOrderFormOrderFormIdCouponsHandler,
  putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdHandler,
  putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameHandler,
  deleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameHandler,
  getApiCheckoutPubOrderFormOrderFormIdInstallmentsHandler,
  postApiCheckoutPubOrderFormOrderFormIdItemsHandler,
  postApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllHandler,
  postApiCheckoutPubOrderFormOrderFormIdItemsUpdateHandler,
  putApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceHandler,
  postApiCheckoutPubOrderFormOrderFormIdMessagesClearHandler,
  patchApiCheckoutPubOrderFormOrderFormIdProfileHandler,
  postApiCheckoutPubOrderFormOrderFormIdTransactionHandler,
  postApiCheckoutPubOrderFormsSimulationHandler,
  putApiCheckoutPubOrdersHandler,
  getApiCheckoutPubPickupPointsHandler,
  getApiCheckoutPubPostalCodeCountryCodePostalCodeHandler,
  getApiCheckoutPubProfilesHandler,
  getApiCheckoutPubRegionsRegionIdHandler,
  getApiCheckoutPvtConfigurationOrderFormHandler,
  postApiCheckoutPvtConfigurationOrderFormHandler,
  getApiCheckoutPvtConfigurationWindowToChangeSellerHandler,
  postApiCheckoutPvtConfigurationWindowToChangeSellerHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/checkout/pub/gatewayCallback/:orderGroup',
    postApiCheckoutPubGatewayCallbackOrderGroupHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/checkout/pub/orderForm',
    getApiCheckoutPubOrderFormHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId',
    getApiCheckoutPubOrderFormOrderFormIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientPreferencesData',
    postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientProfileData',
    postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/marketingData',
    postApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/merchantContextData',
    postApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/paymentData',
    postApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/shippingData',
    postApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/coupons',
    postApiCheckoutPubOrderFormOrderFormIdCouponsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId',
    putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    deleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId/installments',
    getApiCheckoutPubOrderFormOrderFormIdInstallmentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items',
    postApiCheckoutPubOrderFormOrderFormIdItemsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/removeAll',
    postApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/update',
    postApiCheckoutPubOrderFormOrderFormIdItemsUpdateHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/items/:itemIndex/price',
    putApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/messages/clear',
    postApiCheckoutPubOrderFormOrderFormIdMessagesClearHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/checkout/pub/orderForm/:orderFormId/profile',
    patchApiCheckoutPubOrderFormOrderFormIdProfileHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/transaction',
    postApiCheckoutPubOrderFormOrderFormIdTransactionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/checkout/pub/orderForms/simulation',
    postApiCheckoutPubOrderFormsSimulationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/checkout/pub/orders',
    putApiCheckoutPubOrdersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/checkout/pub/pickup-points',
    getApiCheckoutPubPickupPointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/checkout/pub/postal-code/:countryCode/:postalCode',
    getApiCheckoutPubPostalCodeCountryCodePostalCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/checkout/pub/profiles',
    getApiCheckoutPubProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/checkout/pub/regions/:regionId',
    getApiCheckoutPubRegionsRegionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/checkout/pvt/configuration/orderForm',
    getApiCheckoutPvtConfigurationOrderFormHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/checkout/pvt/configuration/orderForm',
    postApiCheckoutPvtConfigurationOrderFormHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    getApiCheckoutPvtConfigurationWindowToChangeSellerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    postApiCheckoutPvtConfigurationWindowToChangeSellerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
