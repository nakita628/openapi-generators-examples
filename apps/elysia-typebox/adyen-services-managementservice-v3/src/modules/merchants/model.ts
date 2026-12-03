import { t, type UnwrapSchema } from 'elysia'

export const MerchantsModel = {
  getMerchantsQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getMerchantsMerchantIdParams: t.Object({ merchantId: t.String() }),
  postMerchantsMerchantIdActivateParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdApiCredentialsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdApiCredentialsQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postMerchantsMerchantIdApiCredentialsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdParams: t.Object({
    merchantId: t.String(),
    apiCredentialId: t.String(),
  }),
  patchMerchantsMerchantIdApiCredentialsApiCredentialIdParams: t.Object({
    merchantId: t.String(),
    apiCredentialId: t.String(),
  }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsParams: t.Object({
    merchantId: t.String(),
    apiCredentialId: t.String(),
  }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsParams: t.Object({
    merchantId: t.String(),
    apiCredentialId: t.String(),
  }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdParams: t.Object({
    merchantId: t.String(),
    apiCredentialId: t.String(),
    originId: t.String(),
  }),
  deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdParams: t.Object({
    merchantId: t.String(),
    apiCredentialId: t.String(),
    originId: t.String(),
  }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyParams: t.Object({
    merchantId: t.String(),
    apiCredentialId: t.String(),
  }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyParams: t.Object({
    merchantId: t.String(),
    apiCredentialId: t.String(),
  }),
  getMerchantsMerchantIdBillingEntitiesParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdBillingEntitiesQuery: t.Object({ name: t.Optional(t.String()) }),
  getMerchantsMerchantIdPaymentMethodSettingsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdPaymentMethodSettingsQuery: t.Object({
    storeId: t.Optional(t.String()),
    businessLineId: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postMerchantsMerchantIdPaymentMethodSettingsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdParams: t.Object({
    merchantId: t.String(),
    paymentMethodId: t.String(),
  }),
  patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdParams: t.Object({
    merchantId: t.String(),
    paymentMethodId: t.String(),
  }),
  postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsParams: t.Object({
    merchantId: t.String(),
    paymentMethodId: t.String(),
  }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsParams: t.Object({
    merchantId: t.String(),
    paymentMethodId: t.String(),
  }),
  getMerchantsMerchantIdPayoutSettingsParams: t.Object({ merchantId: t.String() }),
  postMerchantsMerchantIdPayoutSettingsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdParams: t.Object({
    merchantId: t.String(),
    payoutSettingsId: t.String(),
  }),
  deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdParams: t.Object({
    merchantId: t.String(),
    payoutSettingsId: t.String(),
  }),
  patchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdParams: t.Object({
    merchantId: t.String(),
    payoutSettingsId: t.String(),
  }),
  getMerchantsMerchantIdShippingLocationsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdShippingLocationsQuery: t.Object({
    name: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postMerchantsMerchantIdShippingLocationsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdSplitConfigurationsParams: t.Object({ merchantId: t.String() }),
  postMerchantsMerchantIdSplitConfigurationsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdParams: t.Object({
    merchantId: t.String(),
    splitConfigurationId: t.String(),
  }),
  postMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdParams: t.Object({
    merchantId: t.String(),
    splitConfigurationId: t.String(),
  }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdParams: t.Object({
    merchantId: t.String(),
    splitConfigurationId: t.String(),
  }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdParams: t.Object({
    merchantId: t.String(),
    splitConfigurationId: t.String(),
  }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdParams: t.Object({
    merchantId: t.String(),
    splitConfigurationId: t.String(),
    ruleId: t.String(),
  }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdParams: t.Object({
    merchantId: t.String(),
    splitConfigurationId: t.String(),
    ruleId: t.String(),
  }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdParams:
    t.Object({
      merchantId: t.String(),
      splitConfigurationId: t.String(),
      ruleId: t.String(),
      splitLogicId: t.String(),
    }),
  getMerchantsMerchantIdStoresParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdStoresQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    reference: t.Optional(t.String()),
  }),
  postMerchantsMerchantIdStoresParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdStoresReferenceTerminalLogosParams: t.Object({
    merchantId: t.String(),
    reference: t.String(),
  }),
  getMerchantsMerchantIdStoresReferenceTerminalLogosQuery: t.Object({ model: t.String() }),
  patchMerchantsMerchantIdStoresReferenceTerminalLogosParams: t.Object({
    merchantId: t.String(),
    reference: t.String(),
  }),
  patchMerchantsMerchantIdStoresReferenceTerminalLogosQuery: t.Object({ model: t.String() }),
  getMerchantsMerchantIdStoresReferenceTerminalSettingsParams: t.Object({
    merchantId: t.String(),
    reference: t.String(),
  }),
  patchMerchantsMerchantIdStoresReferenceTerminalSettingsParams: t.Object({
    merchantId: t.String(),
    reference: t.String(),
  }),
  getMerchantsMerchantIdStoresStoreIdParams: t.Object({
    merchantId: t.String(),
    reference: t.String(),
  }),
  patchMerchantsMerchantIdStoresStoreIdParams: t.Object({
    merchantId: t.String(),
    reference: t.String(),
  }),
  getMerchantsMerchantIdTerminalLogosParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdTerminalLogosQuery: t.Object({ model: t.String() }),
  patchMerchantsMerchantIdTerminalLogosParams: t.Object({ merchantId: t.String() }),
  patchMerchantsMerchantIdTerminalLogosQuery: t.Object({ model: t.String() }),
  getMerchantsMerchantIdTerminalModelsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdTerminalOrdersParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdTerminalOrdersQuery: t.Object({
    customerOrderReference: t.Optional(t.String()),
    status: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postMerchantsMerchantIdTerminalOrdersParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdTerminalOrdersOrderIdParams: t.Object({
    merchantId: t.String(),
    orderId: t.String(),
  }),
  patchMerchantsMerchantIdTerminalOrdersOrderIdParams: t.Object({
    merchantId: t.String(),
    orderId: t.String(),
  }),
  postMerchantsMerchantIdTerminalOrdersOrderIdCancelParams: t.Object({
    merchantId: t.String(),
    orderId: t.String(),
  }),
  getMerchantsMerchantIdTerminalProductsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdTerminalProductsQuery: t.Object({
    country: t.String(),
    terminalModelId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getMerchantsMerchantIdTerminalSettingsParams: t.Object({ merchantId: t.String() }),
  patchMerchantsMerchantIdTerminalSettingsParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdUsersParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdUsersQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.String()),
  }),
  postMerchantsMerchantIdUsersParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdUsersUserIdParams: t.Object({ merchantId: t.String(), userId: t.String() }),
  patchMerchantsMerchantIdUsersUserIdParams: t.Object({
    merchantId: t.String(),
    userId: t.String(),
  }),
  getMerchantsMerchantIdWebhooksParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdWebhooksQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postMerchantsMerchantIdWebhooksParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdWebhooksWebhookIdParams: t.Object({
    merchantId: t.String(),
    webhookId: t.String(),
  }),
  deleteMerchantsMerchantIdWebhooksWebhookIdParams: t.Object({
    merchantId: t.String(),
    webhookId: t.String(),
  }),
  patchMerchantsMerchantIdWebhooksWebhookIdParams: t.Object({
    merchantId: t.String(),
    webhookId: t.String(),
  }),
  postMerchantsMerchantIdWebhooksWebhookIdGenerateHmacParams: t.Object({
    merchantId: t.String(),
    webhookId: t.String(),
  }),
  postMerchantsMerchantIdWebhooksWebhookIdTestParams: t.Object({
    merchantId: t.String(),
    webhookId: t.String(),
  }),
  getMerchantsMerchantIdTerminalThemesParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdTerminalThemesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 10000, default: 1 })),
    search: t.Optional(t.String()),
  }),
  postMerchantsMerchantIdTerminalThemesParams: t.Object({ merchantId: t.String() }),
  postMerchantsMerchantIdTerminalThemesUnapplyParams: t.Object({ merchantId: t.String() }),
  getMerchantsMerchantIdTerminalThemesIdParams: t.Object({
    merchantId: t.String(),
    id: t.String(),
  }),
  deleteMerchantsMerchantIdTerminalThemesIdParams: t.Object({
    merchantId: t.String(),
    id: t.String(),
  }),
  patchMerchantsMerchantIdTerminalThemesIdParams: t.Object({
    merchantId: t.String(),
    id: t.String(),
  }),
  postMerchantsMerchantIdTerminalThemesIdApplyParams: t.Object({
    merchantId: t.String(),
    id: t.String(),
  }),
  postMerchantsMerchantIdTerminalThemesIdAssetsParams: t.Object({
    merchantId: t.String(),
    id: t.String(),
  }),
  postMerchantsMerchantIdTerminalThemesIdAssetsQuery: t.Object({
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
  postMerchantsMerchantIdTerminalThemesIdAssetsBody: t.Form(
    {
      file: t.File({
        description:
          'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
      }),
    },
    { description: 'Multipart form data for uploading a single terminal theme asset.' },
  ),
  deleteMerchantsMerchantIdTerminalThemesIdAssetsParams: t.Object({
    merchantId: t.String(),
    id: t.String(),
  }),
  deleteMerchantsMerchantIdTerminalThemesIdAssetsQuery: t.Object({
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
  postMerchantsMerchantIdTerminalThemesIdAssetsReplaceParams: t.Object({
    merchantId: t.String(),
    id: t.String(),
  }),
  postMerchantsMerchantIdTerminalThemesIdAssetsReplaceQuery: t.Object({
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
  postMerchantsMerchantIdTerminalThemesIdAssetsReplaceBody: t.Form(
    {
      file: t.File({
        description:
          'The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type such as application/octet-stream is rejected with response code **422**. The maximum asset size depends on the terminal model: up to 100 MB for SFO1 and M450, or 10 MB for all other models.',
      }),
    },
    { description: 'Multipart form data for uploading a single terminal theme asset.' },
  ),
} as const

export type MerchantsModel = {
  [k in keyof typeof MerchantsModel]: UnwrapSchema<(typeof MerchantsModel)[k]>
}
