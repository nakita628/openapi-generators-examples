import { Hono } from 'hono'
import {
  getMerchantsHandler,
  postMerchantsHandler,
  getMerchantsMerchantIdHandler,
  postMerchantsMerchantIdActivateHandler,
  getMerchantsMerchantIdApiCredentialsHandler,
  postMerchantsMerchantIdApiCredentialsHandler,
  getMerchantsMerchantIdApiCredentialsApiCredentialIdHandler,
  patchMerchantsMerchantIdApiCredentialsApiCredentialIdHandler,
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler,
  postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler,
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler,
  deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler,
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyHandler,
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyHandler,
  getMerchantsMerchantIdBillingEntitiesHandler,
  getMerchantsMerchantIdPaymentMethodSettingsHandler,
  postMerchantsMerchantIdPaymentMethodSettingsHandler,
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler,
  patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler,
  postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsHandler,
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsHandler,
  getMerchantsMerchantIdPayoutSettingsHandler,
  postMerchantsMerchantIdPayoutSettingsHandler,
  getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler,
  deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler,
  patchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler,
  getMerchantsMerchantIdShippingLocationsHandler,
  postMerchantsMerchantIdShippingLocationsHandler,
  getMerchantsMerchantIdSplitConfigurationsHandler,
  postMerchantsMerchantIdSplitConfigurationsHandler,
  getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler,
  postMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler,
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler,
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler,
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler,
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler,
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdHandler,
  getMerchantsMerchantIdStoresHandler,
  postMerchantsMerchantIdStoresHandler,
  getMerchantsMerchantIdStoresReferenceTerminalLogosHandler,
  patchMerchantsMerchantIdStoresReferenceTerminalLogosHandler,
  getMerchantsMerchantIdStoresReferenceTerminalSettingsHandler,
  patchMerchantsMerchantIdStoresReferenceTerminalSettingsHandler,
  getMerchantsMerchantIdStoresStoreIdHandler,
  patchMerchantsMerchantIdStoresStoreIdHandler,
  getMerchantsMerchantIdTerminalLogosHandler,
  patchMerchantsMerchantIdTerminalLogosHandler,
  getMerchantsMerchantIdTerminalModelsHandler,
  getMerchantsMerchantIdTerminalOrdersHandler,
  postMerchantsMerchantIdTerminalOrdersHandler,
  getMerchantsMerchantIdTerminalOrdersOrderIdHandler,
  patchMerchantsMerchantIdTerminalOrdersOrderIdHandler,
  postMerchantsMerchantIdTerminalOrdersOrderIdCancelHandler,
  getMerchantsMerchantIdTerminalProductsHandler,
  getMerchantsMerchantIdTerminalSettingsHandler,
  patchMerchantsMerchantIdTerminalSettingsHandler,
  getMerchantsMerchantIdUsersHandler,
  postMerchantsMerchantIdUsersHandler,
  getMerchantsMerchantIdUsersUserIdHandler,
  patchMerchantsMerchantIdUsersUserIdHandler,
  getMerchantsMerchantIdWebhooksHandler,
  postMerchantsMerchantIdWebhooksHandler,
  getMerchantsMerchantIdWebhooksWebhookIdHandler,
  deleteMerchantsMerchantIdWebhooksWebhookIdHandler,
  patchMerchantsMerchantIdWebhooksWebhookIdHandler,
  postMerchantsMerchantIdWebhooksWebhookIdGenerateHmacHandler,
  postMerchantsMerchantIdWebhooksWebhookIdTestHandler,
  getMerchantsMerchantIdTerminalThemesHandler,
  postMerchantsMerchantIdTerminalThemesHandler,
  postMerchantsMerchantIdTerminalThemesUnapplyHandler,
  getMerchantsMerchantIdTerminalThemesIdHandler,
  deleteMerchantsMerchantIdTerminalThemesIdHandler,
  patchMerchantsMerchantIdTerminalThemesIdHandler,
  postMerchantsMerchantIdTerminalThemesIdApplyHandler,
  postMerchantsMerchantIdTerminalThemesIdAssetsHandler,
  deleteMerchantsMerchantIdTerminalThemesIdAssetsHandler,
  postMerchantsMerchantIdTerminalThemesIdAssetsReplaceHandler,
} from '../routes'

export const merchantsHandler = new Hono()
  .get(
    '/merchants',
    getMerchantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants',
    postMerchantsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId',
    getMerchantsMerchantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/activate',
    postMerchantsMerchantIdActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/apiCredentials',
    getMerchantsMerchantIdApiCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/apiCredentials',
    postMerchantsMerchantIdApiCredentialsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    getMerchantsMerchantIdApiCredentialsApiCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId',
    patchMerchantsMerchantIdApiCredentialsApiCredentialIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins',
    postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateApiKey',
    postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/merchants/:merchantId/apiCredentials/:apiCredentialId/generateClientKey',
    postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/billingEntities',
    getMerchantsMerchantIdBillingEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings',
    getMerchantsMerchantIdPaymentMethodSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings',
    postMerchantsMerchantIdPaymentMethodSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId',
    patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/addApplePayDomains',
    postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/paymentMethodSettings/:paymentMethodId/getApplePayDomains',
    getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/payoutSettings',
    getMerchantsMerchantIdPayoutSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/payoutSettings',
    postMerchantsMerchantIdPayoutSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/payoutSettings/:payoutSettingsId',
    patchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/shippingLocations',
    getMerchantsMerchantIdShippingLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/shippingLocations',
    postMerchantsMerchantIdShippingLocationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/splitConfigurations',
    getMerchantsMerchantIdSplitConfigurationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/splitConfigurations',
    postMerchantsMerchantIdSplitConfigurationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    postMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId',
    patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId',
    patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/merchants/:merchantId/splitConfigurations/:splitConfigurationId/rules/:ruleId/splitLogic/:splitLogicId',
    patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/stores',
    getMerchantsMerchantIdStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/stores',
    postMerchantsMerchantIdStoresHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    getMerchantsMerchantIdStoresReferenceTerminalLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalLogos',
    patchMerchantsMerchantIdStoresReferenceTerminalLogosHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    getMerchantsMerchantIdStoresReferenceTerminalSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/stores/:reference/terminalSettings',
    patchMerchantsMerchantIdStoresReferenceTerminalSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/merchants/:merchantId/stores/:storeId',
    getMerchantsMerchantIdStoresStoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/stores/:storeId',
    patchMerchantsMerchantIdStoresStoreIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/terminalLogos',
    getMerchantsMerchantIdTerminalLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/terminalLogos',
    patchMerchantsMerchantIdTerminalLogosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/terminalModels',
    getMerchantsMerchantIdTerminalModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/terminalOrders',
    getMerchantsMerchantIdTerminalOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/terminalOrders',
    postMerchantsMerchantIdTerminalOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/terminalOrders/:orderId',
    getMerchantsMerchantIdTerminalOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/terminalOrders/:orderId',
    patchMerchantsMerchantIdTerminalOrdersOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/terminalOrders/:orderId/cancel',
    postMerchantsMerchantIdTerminalOrdersOrderIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/terminalProducts',
    getMerchantsMerchantIdTerminalProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/terminalSettings',
    getMerchantsMerchantIdTerminalSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/terminalSettings',
    patchMerchantsMerchantIdTerminalSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/users',
    getMerchantsMerchantIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/users',
    postMerchantsMerchantIdUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/users/:userId',
    getMerchantsMerchantIdUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/users/:userId',
    patchMerchantsMerchantIdUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/webhooks',
    getMerchantsMerchantIdWebhooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/webhooks',
    postMerchantsMerchantIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/webhooks/:webhookId',
    getMerchantsMerchantIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/merchants/:merchantId/webhooks/:webhookId',
    deleteMerchantsMerchantIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/webhooks/:webhookId',
    patchMerchantsMerchantIdWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/generateHmac',
    postMerchantsMerchantIdWebhooksWebhookIdGenerateHmacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/webhooks/:webhookId/test',
    postMerchantsMerchantIdWebhooksWebhookIdTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/terminalThemes',
    getMerchantsMerchantIdTerminalThemesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/terminalThemes',
    postMerchantsMerchantIdTerminalThemesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/terminalThemes/unapply',
    postMerchantsMerchantIdTerminalThemesUnapplyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantId/terminalThemes/:id',
    getMerchantsMerchantIdTerminalThemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id',
    deleteMerchantsMerchantIdTerminalThemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/merchants/:merchantId/terminalThemes/:id',
    patchMerchantsMerchantIdTerminalThemesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/apply',
    postMerchantsMerchantIdTerminalThemesIdApplyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    postMerchantsMerchantIdTerminalThemesIdAssetsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/merchants/:merchantId/terminalThemes/:id/assets',
    deleteMerchantsMerchantIdTerminalThemesIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantId/terminalThemes/:id/assets/replace',
    postMerchantsMerchantIdTerminalThemesIdAssetsReplaceHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
