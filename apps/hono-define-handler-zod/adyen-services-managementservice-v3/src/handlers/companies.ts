import { Hono } from 'hono'
import {
  getCompaniesHandler,
  getCompaniesCompanyIdHandler,
  getCompaniesCompanyIdAndroidAppsHandler,
  postCompaniesCompanyIdAndroidAppsHandler,
  getCompaniesCompanyIdAndroidAppsIdHandler,
  patchCompaniesCompanyIdAndroidAppsIdHandler,
  getCompaniesCompanyIdAndroidCertificatesHandler,
  postCompaniesCompanyIdAndroidCertificatesHandler,
  getCompaniesCompanyIdApiCredentialsHandler,
  postCompaniesCompanyIdApiCredentialsHandler,
  getCompaniesCompanyIdApiCredentialsApiCredentialIdHandler,
  patchCompaniesCompanyIdApiCredentialsApiCredentialIdHandler,
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler,
  postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler,
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler,
  deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler,
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyHandler,
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyHandler,
  getCompaniesCompanyIdBillingEntitiesHandler,
  getCompaniesCompanyIdMerchantsHandler,
  getCompaniesCompanyIdShippingLocationsHandler,
  postCompaniesCompanyIdShippingLocationsHandler,
  getCompaniesCompanyIdTerminalActionsHandler,
  getCompaniesCompanyIdTerminalActionsActionIdHandler,
  getCompaniesCompanyIdTerminalLogosHandler,
  patchCompaniesCompanyIdTerminalLogosHandler,
  getCompaniesCompanyIdTerminalModelsHandler,
  getCompaniesCompanyIdTerminalOrdersHandler,
  postCompaniesCompanyIdTerminalOrdersHandler,
  getCompaniesCompanyIdTerminalOrdersOrderIdHandler,
  patchCompaniesCompanyIdTerminalOrdersOrderIdHandler,
  postCompaniesCompanyIdTerminalOrdersOrderIdCancelHandler,
  getCompaniesCompanyIdTerminalProductsHandler,
  getCompaniesCompanyIdTerminalSettingsHandler,
  patchCompaniesCompanyIdTerminalSettingsHandler,
  getCompaniesCompanyIdUsersHandler,
  postCompaniesCompanyIdUsersHandler,
  getCompaniesCompanyIdUsersUserIdHandler,
  patchCompaniesCompanyIdUsersUserIdHandler,
  getCompaniesCompanyIdWebhooksHandler,
  postCompaniesCompanyIdWebhooksHandler,
  getCompaniesCompanyIdWebhooksWebhookIdHandler,
  deleteCompaniesCompanyIdWebhooksWebhookIdHandler,
  patchCompaniesCompanyIdWebhooksWebhookIdHandler,
  postCompaniesCompanyIdWebhooksWebhookIdGenerateHmacHandler,
  postCompaniesCompanyIdWebhooksWebhookIdTestHandler,
  postCompaniesCompanyIdCampaignManagementHandler,
  getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdHandler,
  deleteCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler,
  patchCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler,
  postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusHandler,
  getCompaniesCompanyIdClientCertificatesHandler,
  postCompaniesCompanyIdClientCertificatesHandler,
  postCompaniesCompanyIdNonprofitsHandler,
  getCompaniesCompanyIdTerminalThemesHandler,
  postCompaniesCompanyIdTerminalThemesHandler,
  postCompaniesCompanyIdTerminalThemesUnapplyHandler,
  getCompaniesCompanyIdTerminalThemesIdHandler,
  deleteCompaniesCompanyIdTerminalThemesIdHandler,
  patchCompaniesCompanyIdTerminalThemesIdHandler,
  postCompaniesCompanyIdTerminalThemesIdApplyHandler,
  postCompaniesCompanyIdTerminalThemesIdAssetsHandler,
  deleteCompaniesCompanyIdTerminalThemesIdAssetsHandler,
  postCompaniesCompanyIdTerminalThemesIdAssetsReplaceHandler,
} from '../routes'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    getCompaniesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId',
    getCompaniesCompanyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/androidApps',
    getCompaniesCompanyIdAndroidAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/androidApps',
    postCompaniesCompanyIdAndroidAppsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/androidApps/:id',
    getCompaniesCompanyIdAndroidAppsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/androidApps/:id',
    patchCompaniesCompanyIdAndroidAppsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/androidCertificates',
    getCompaniesCompanyIdAndroidCertificatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/androidCertificates',
    postCompaniesCompanyIdAndroidCertificatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/apiCredentials',
    getCompaniesCompanyIdApiCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/apiCredentials',
    postCompaniesCompanyIdApiCredentialsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    getCompaniesCompanyIdApiCredentialsApiCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    patchCompaniesCompanyIdApiCredentialsApiCredentialIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateApiKey',
    postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateClientKey',
    postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/companies/:companyId/billingEntities',
    getCompaniesCompanyIdBillingEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/merchants',
    getCompaniesCompanyIdMerchantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/shippingLocations',
    getCompaniesCompanyIdShippingLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/shippingLocations',
    postCompaniesCompanyIdShippingLocationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalActions',
    getCompaniesCompanyIdTerminalActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalActions/:actionId',
    getCompaniesCompanyIdTerminalActionsActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalLogos',
    getCompaniesCompanyIdTerminalLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/terminalLogos',
    patchCompaniesCompanyIdTerminalLogosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalModels',
    getCompaniesCompanyIdTerminalModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalOrders',
    getCompaniesCompanyIdTerminalOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/terminalOrders',
    postCompaniesCompanyIdTerminalOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalOrders/:orderId',
    getCompaniesCompanyIdTerminalOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/terminalOrders/:orderId',
    patchCompaniesCompanyIdTerminalOrdersOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/terminalOrders/:orderId/cancel',
    postCompaniesCompanyIdTerminalOrdersOrderIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalProducts',
    getCompaniesCompanyIdTerminalProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalSettings',
    getCompaniesCompanyIdTerminalSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/terminalSettings',
    patchCompaniesCompanyIdTerminalSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/users',
    getCompaniesCompanyIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/users',
    postCompaniesCompanyIdUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/users/:userId',
    getCompaniesCompanyIdUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/users/:userId',
    patchCompaniesCompanyIdUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/webhooks',
    getCompaniesCompanyIdWebhooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/webhooks',
    postCompaniesCompanyIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/webhooks/:webhookId',
    getCompaniesCompanyIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/companies/:companyId/webhooks/:webhookId',
    deleteCompaniesCompanyIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/webhooks/:webhookId',
    patchCompaniesCompanyIdWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/generateHmac',
    postCompaniesCompanyIdWebhooksWebhookIdGenerateHmacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/test',
    postCompaniesCompanyIdWebhooksWebhookIdTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/campaignManagement',
    postCompaniesCompanyIdCampaignManagementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/campaignManagement/accountHolders/:accountHolderId',
    getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    deleteCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    patchCompaniesCompanyIdCampaignManagementDonationCampaignIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/companies/:companyId/campaignManagement/:donationCampaignId/status/:status',
    postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/companies/:companyId/clientCertificates',
    getCompaniesCompanyIdClientCertificatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/clientCertificates',
    postCompaniesCompanyIdClientCertificatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/nonprofits',
    postCompaniesCompanyIdNonprofitsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalThemes',
    getCompaniesCompanyIdTerminalThemesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/terminalThemes',
    postCompaniesCompanyIdTerminalThemesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/terminalThemes/unapply',
    postCompaniesCompanyIdTerminalThemesUnapplyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/companies/:companyId/terminalThemes/:id',
    getCompaniesCompanyIdTerminalThemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id',
    deleteCompaniesCompanyIdTerminalThemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/companies/:companyId/terminalThemes/:id',
    patchCompaniesCompanyIdTerminalThemesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/apply',
    postCompaniesCompanyIdTerminalThemesIdApplyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets',
    postCompaniesCompanyIdTerminalThemesIdAssetsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id/assets',
    deleteCompaniesCompanyIdTerminalThemesIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets/replace',
    postCompaniesCompanyIdTerminalThemesIdAssetsReplaceHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
