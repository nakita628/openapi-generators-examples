import { t, type UnwrapSchema } from 'elysia'

export const CompaniesModel = {
  getCompaniesQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getCompaniesCompanyIdParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdAndroidAppsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdAndroidAppsQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    packageName: t.Optional(t.String()),
    versionCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postCompaniesCompanyIdAndroidAppsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdAndroidAppsIdParams: t.Object({ companyId: t.String(), id: t.String() }),
  patchCompaniesCompanyIdAndroidAppsIdParams: t.Object({ companyId: t.String(), id: t.String() }),
  getCompaniesCompanyIdAndroidCertificatesParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdAndroidCertificatesQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    certificateName: t.Optional(t.String()),
  }),
  postCompaniesCompanyIdAndroidCertificatesParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdApiCredentialsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdApiCredentialsQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postCompaniesCompanyIdApiCredentialsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdParams: t.Object({
    companyId: t.String(),
    apiCredentialId: t.String(),
  }),
  patchCompaniesCompanyIdApiCredentialsApiCredentialIdParams: t.Object({
    companyId: t.String(),
    apiCredentialId: t.String(),
  }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsParams: t.Object({
    companyId: t.String(),
    apiCredentialId: t.String(),
  }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsParams: t.Object({
    companyId: t.String(),
    apiCredentialId: t.String(),
  }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdParams: t.Object({
    companyId: t.String(),
    apiCredentialId: t.String(),
    originId: t.String(),
  }),
  deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdParams: t.Object({
    companyId: t.String(),
    apiCredentialId: t.String(),
    originId: t.String(),
  }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyParams: t.Object({
    companyId: t.String(),
    apiCredentialId: t.String(),
  }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyParams: t.Object({
    companyId: t.String(),
    apiCredentialId: t.String(),
  }),
  getCompaniesCompanyIdBillingEntitiesParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdBillingEntitiesQuery: t.Object({ name: t.Optional(t.String()) }),
  getCompaniesCompanyIdMerchantsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdMerchantsQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getCompaniesCompanyIdShippingLocationsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdShippingLocationsQuery: t.Object({
    name: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postCompaniesCompanyIdShippingLocationsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalActionsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalActionsQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    status: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  getCompaniesCompanyIdTerminalActionsActionIdParams: t.Object({
    companyId: t.String(),
    actionId: t.String(),
  }),
  getCompaniesCompanyIdTerminalLogosParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalLogosQuery: t.Object({ model: t.String() }),
  patchCompaniesCompanyIdTerminalLogosParams: t.Object({ companyId: t.String() }),
  patchCompaniesCompanyIdTerminalLogosQuery: t.Object({ model: t.String() }),
  getCompaniesCompanyIdTerminalModelsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalOrdersParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalOrdersQuery: t.Object({
    customerOrderReference: t.Optional(t.String()),
    status: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postCompaniesCompanyIdTerminalOrdersParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalOrdersOrderIdParams: t.Object({
    companyId: t.String(),
    orderId: t.String(),
  }),
  patchCompaniesCompanyIdTerminalOrdersOrderIdParams: t.Object({
    companyId: t.String(),
    orderId: t.String(),
  }),
  postCompaniesCompanyIdTerminalOrdersOrderIdCancelParams: t.Object({
    companyId: t.String(),
    orderId: t.String(),
  }),
  getCompaniesCompanyIdTerminalProductsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalProductsQuery: t.Object({
    country: t.String(),
    terminalModelId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getCompaniesCompanyIdTerminalSettingsParams: t.Object({ companyId: t.String() }),
  patchCompaniesCompanyIdTerminalSettingsParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdUsersParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdUsersQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.String()),
  }),
  postCompaniesCompanyIdUsersParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdUsersUserIdParams: t.Object({ companyId: t.String(), userId: t.String() }),
  patchCompaniesCompanyIdUsersUserIdParams: t.Object({ companyId: t.String(), userId: t.String() }),
  getCompaniesCompanyIdWebhooksParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdWebhooksQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postCompaniesCompanyIdWebhooksParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdWebhooksWebhookIdParams: t.Object({
    companyId: t.String(),
    webhookId: t.String(),
  }),
  deleteCompaniesCompanyIdWebhooksWebhookIdParams: t.Object({
    companyId: t.String(),
    webhookId: t.String(),
  }),
  patchCompaniesCompanyIdWebhooksWebhookIdParams: t.Object({
    companyId: t.String(),
    webhookId: t.String(),
  }),
  postCompaniesCompanyIdWebhooksWebhookIdGenerateHmacParams: t.Object({
    companyId: t.String(),
    webhookId: t.String(),
  }),
  postCompaniesCompanyIdWebhooksWebhookIdTestParams: t.Object({
    companyId: t.String(),
    webhookId: t.String(),
  }),
  postCompaniesCompanyIdCampaignManagementParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdParams: t.Object({
    companyId: t.String(),
    accountHolderId: t.String(),
  }),
  getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQuery: t.Object({
    status: t.Optional(t.String()),
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  deleteCompaniesCompanyIdCampaignManagementDonationCampaignIdParams: t.Object({
    companyId: t.String(),
    donationCampaignId: t.String(),
  }),
  patchCompaniesCompanyIdCampaignManagementDonationCampaignIdParams: t.Object({
    companyId: t.String(),
    donationCampaignId: t.String(),
  }),
  postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusParams: t.Object({
    companyId: t.String(),
    donationCampaignId: t.String(),
    status: t.UnionEnum(['activate', 'end'], { default: undefined }),
  }),
  getCompaniesCompanyIdClientCertificatesParams: t.Object({
    companyId: t.String({
      minLength: 1,
      description: 'The unique identifier of the company account.',
    }),
  }),
  postCompaniesCompanyIdClientCertificatesParams: t.Object({
    companyId: t.String({
      minLength: 1,
      description: 'The unique identifier of the company account.',
    }),
  }),
  postCompaniesCompanyIdNonprofitsParams: t.Object({ companyId: t.String() }),
  postCompaniesCompanyIdNonprofitsQuery: t.Object({
    searchTerm: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    pageNumber: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
    goal: t.Optional(t.Array(t.String())),
  }),
  getCompaniesCompanyIdTerminalThemesParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalThemesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 10000, default: 1 })),
    search: t.Optional(t.String()),
  }),
  postCompaniesCompanyIdTerminalThemesParams: t.Object({ companyId: t.String() }),
  postCompaniesCompanyIdTerminalThemesUnapplyParams: t.Object({ companyId: t.String() }),
  getCompaniesCompanyIdTerminalThemesIdParams: t.Object({ companyId: t.String(), id: t.String() }),
  deleteCompaniesCompanyIdTerminalThemesIdParams: t.Object({
    companyId: t.String(),
    id: t.String(),
  }),
  patchCompaniesCompanyIdTerminalThemesIdParams: t.Object({
    companyId: t.String(),
    id: t.String(),
  }),
  postCompaniesCompanyIdTerminalThemesIdApplyParams: t.Object({
    companyId: t.String(),
    id: t.String(),
  }),
  postCompaniesCompanyIdTerminalThemesIdAssetsParams: t.Object({
    companyId: t.String(),
    id: t.String(),
  }),
  postCompaniesCompanyIdTerminalThemesIdAssetsQuery: t.Object({
    type: t.UnionEnum(
      ['logo', 'homeScreen', 'idleScreen', 'afterPaymentScreen', 'shopperEngagementScreen'],
      { default: undefined },
    ),
    model: t.UnionEnum(
      [
        'All',
        'SFO1',
        'M450',
        'S1F2',
        'S1E2L',
        'S1F2L',
        'S1F4Pro',
        'S1E4Pro',
        'S1U2',
        'S1U2M4',
        'LDN1',
        'AMS1',
        'P630',
      ],
      { default: undefined },
    ),
  }),
  postCompaniesCompanyIdTerminalThemesIdAssetsBody: t.Form(
    {
      file: t.File({
        description:
          'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
      }),
    },
    { description: 'Multipart form data for uploading a single terminal theme asset.' },
  ),
  deleteCompaniesCompanyIdTerminalThemesIdAssetsParams: t.Object({
    companyId: t.String(),
    id: t.String(),
  }),
  deleteCompaniesCompanyIdTerminalThemesIdAssetsQuery: t.Object({
    type: t.UnionEnum(
      ['logo', 'homeScreen', 'idleScreen', 'afterPaymentScreen', 'shopperEngagementScreen'],
      { default: undefined },
    ),
    model: t.UnionEnum(
      [
        'All',
        'SFO1',
        'M450',
        'S1F2',
        'S1E2L',
        'S1F2L',
        'S1F4Pro',
        'S1E4Pro',
        'S1U2',
        'S1U2M4',
        'LDN1',
        'AMS1',
        'P630',
      ],
      { default: undefined },
    ),
  }),
  postCompaniesCompanyIdTerminalThemesIdAssetsReplaceParams: t.Object({
    companyId: t.String(),
    id: t.String(),
  }),
  postCompaniesCompanyIdTerminalThemesIdAssetsReplaceQuery: t.Object({
    type: t.UnionEnum(
      ['logo', 'homeScreen', 'idleScreen', 'afterPaymentScreen', 'shopperEngagementScreen'],
      { default: undefined },
    ),
    model: t.UnionEnum(
      [
        'All',
        'SFO1',
        'M450',
        'S1F2',
        'S1E2L',
        'S1F2L',
        'S1F4Pro',
        'S1E4Pro',
        'S1U2',
        'S1U2M4',
        'LDN1',
        'AMS1',
        'P630',
      ],
      { default: undefined },
    ),
  }),
  postCompaniesCompanyIdTerminalThemesIdAssetsReplaceBody: t.Form(
    {
      file: t.File({
        description:
          'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
      }),
    },
    { description: 'Multipart form data for uploading a single terminal theme asset.' },
  ),
} as const

export type CompaniesModel = {
  [k in keyof typeof CompaniesModel]: UnwrapSchema<(typeof CompaniesModel)[k]>
}
