import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  AlertBaseInputSchema,
  AlertThresholdBaseObjectSchema,
  AlertThresholdInputSchema,
  AlertThresholdObjectSchema,
  ApiErrorAttributedUsageQueryLimitSchema,
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  AppliedCouponSchema,
  AppliedCouponObjectSchema,
  AppliedCouponObjectExtendedSchema,
  AppliedCouponsPaginatedSchema,
  AppliedInvoiceCustomSectionObjectSchema,
  AppliedUsageThresholdObjectSchema,
  AttributedUsageSchema,
  AttributedUsageChargeUsageObjectSchema,
  AttributedUsageObjectSchema,
  AttributedUsageRowObjectSchema,
  AttributedUsageTotalsObjectSchema,
  BaseAppliedTaxSchema,
  ChargeModelEnumSchema,
  CountryOrNullSchema,
  CreditNoteAppliedTaxObjectSchema,
  CreditNoteErrorDetailsObjectSchema,
  CreditNoteItemObjectSchema,
  CreditNoteObjectSchema,
  CreditNotesPaginatedSchema,
  CreditObjectSchema,
  CurrencySchema,
  CurrencyOrNullSchema,
  CustomerSchema,
  CustomerBaseObjectSchema,
  CustomerBillingConfigurationSchema,
  CustomerBillingConfigurationInputSchema,
  CustomerBillingConfigurationObjectSchema,
  CustomerChargeFiltersUsageObjectSchema,
  CustomerChargeGroupedUsageObjectSchema,
  CustomerChargeUsageObjectSchema,
  CustomerCheckoutUrlSchema,
  CustomerCreateInputSchema,
  CustomerMetadataSchema,
  CustomerObjectSchema,
  CustomerObjectExtendedSchema,
  CustomerPastUsageSchema,
  CustomerProjectedChargeFiltersUsageObjectSchema,
  CustomerProjectedChargeGroupedUsageObjectSchema,
  CustomerProjectedChargeUsageObjectSchema,
  CustomerProjectedUsageSchema,
  CustomerProjectedUsageObjectSchema,
  CustomerUsageSchema,
  CustomerUsageObjectSchema,
  CustomerWalletCreateInputSchema,
  CustomersPaginatedSchema,
  ErrorDetailObjectSchema,
  FeeAmountDetailsSchema,
  FeeAppliedTaxObjectSchema,
  FeeObjectSchema,
  IntegrationCustomerSchema,
  InvoiceAppliedInvoiceCustomSectionObjectSchema,
  InvoiceAppliedTaxObjectSchema,
  InvoiceBaseObjectSchema,
  InvoiceCustomSectionInputSchema,
  InvoiceCustomSectionObjectSchema,
  InvoiceMetadataObjectSchema,
  InvoiceObjectSchema,
  InvoicesPaginatedSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  PaginationMetaSchema,
  PaymentMethodSchema,
  PaymentMethodObjectSchema,
  PaymentMethodReferenceSchema,
  PaymentMethodsPaginatedSchema,
  PaymentObjectSchema,
  PaymentRequestObjectSchema,
  PaymentRequestsPaginatedSchema,
  PaymentTermObjectSchema,
  PaymentsPaginatedSchema,
  PresentationBreakdownsObjectSchema,
  PricingUnitDetailsObjectSchema,
  ProjectedUsagePricingUnitDetailsObjectSchema,
  SubscriptionActivationRuleObjectSchema,
  SubscriptionObjectSchema,
  SubscriptionsPaginatedSchema,
  TaxCodesSchema,
  TaxObjectSchema,
  TimezoneSchema,
  TimezoneOrNullSchema,
  UsagePricingUnitDetailsObjectSchema,
  UsageThresholdObjectSchema,
  WalletSchema,
  WalletAlertSchema,
  WalletAlertBatchCreateInputSchema,
  WalletAlertCreateInputSchema,
  WalletAlertObjectSchema,
  WalletAlertUpdateInputSchema,
  WalletAlertsSchema,
  WalletBaseInputSchema,
  WalletFeeTypeEnumSchema,
  WalletMetadataResponseSchema,
  WalletObjectSchema,
  WalletRecurringTransactionRuleSchema,
  WalletUpdateInputSchema,
  WalletsPaginatedSchema,
} from '../../components/schemas'
import { CustomersModel } from './model'

export const customers = new Elysia()
  .model({
    Address: AddressSchema,
    AlertBaseInput: AlertBaseInputSchema,
    AlertThresholdBaseObject: AlertThresholdBaseObjectSchema,
    AlertThresholdInput: AlertThresholdInputSchema,
    AlertThresholdObject: AlertThresholdObjectSchema,
    ApiErrorAttributedUsageQueryLimit: ApiErrorAttributedUsageQueryLimitSchema,
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotAllowed: ApiErrorNotAllowedSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    AppliedCoupon: AppliedCouponSchema,
    AppliedCouponObject: AppliedCouponObjectSchema,
    AppliedCouponObjectExtended: AppliedCouponObjectExtendedSchema,
    AppliedCouponsPaginated: AppliedCouponsPaginatedSchema,
    AppliedInvoiceCustomSectionObject: AppliedInvoiceCustomSectionObjectSchema,
    AppliedUsageThresholdObject: AppliedUsageThresholdObjectSchema,
    AttributedUsage: AttributedUsageSchema,
    AttributedUsageChargeUsageObject: AttributedUsageChargeUsageObjectSchema,
    AttributedUsageObject: AttributedUsageObjectSchema,
    AttributedUsageRowObject: AttributedUsageRowObjectSchema,
    AttributedUsageTotalsObject: AttributedUsageTotalsObjectSchema,
    BaseAppliedTax: BaseAppliedTaxSchema,
    ChargeModelEnum: ChargeModelEnumSchema,
    CountryOrNull: CountryOrNullSchema,
    CreditNoteAppliedTaxObject: CreditNoteAppliedTaxObjectSchema,
    CreditNoteErrorDetailsObject: CreditNoteErrorDetailsObjectSchema,
    CreditNoteItemObject: CreditNoteItemObjectSchema,
    CreditNoteObject: CreditNoteObjectSchema,
    CreditNotesPaginated: CreditNotesPaginatedSchema,
    CreditObject: CreditObjectSchema,
    Currency: CurrencySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    Customer: CustomerSchema,
    CustomerBaseObject: CustomerBaseObjectSchema,
    CustomerBillingConfiguration: CustomerBillingConfigurationSchema,
    CustomerBillingConfigurationInput: CustomerBillingConfigurationInputSchema,
    CustomerBillingConfigurationObject: CustomerBillingConfigurationObjectSchema,
    CustomerChargeFiltersUsageObject: CustomerChargeFiltersUsageObjectSchema,
    CustomerChargeGroupedUsageObject: CustomerChargeGroupedUsageObjectSchema,
    CustomerChargeUsageObject: CustomerChargeUsageObjectSchema,
    CustomerCheckoutUrl: CustomerCheckoutUrlSchema,
    CustomerCreateInput: CustomerCreateInputSchema,
    CustomerMetadata: CustomerMetadataSchema,
    CustomerObject: CustomerObjectSchema,
    CustomerObjectExtended: CustomerObjectExtendedSchema,
    CustomerPastUsage: CustomerPastUsageSchema,
    CustomerProjectedChargeFiltersUsageObject: CustomerProjectedChargeFiltersUsageObjectSchema,
    CustomerProjectedChargeGroupedUsageObject: CustomerProjectedChargeGroupedUsageObjectSchema,
    CustomerProjectedChargeUsageObject: CustomerProjectedChargeUsageObjectSchema,
    CustomerProjectedUsage: CustomerProjectedUsageSchema,
    CustomerProjectedUsageObject: CustomerProjectedUsageObjectSchema,
    CustomerUsage: CustomerUsageSchema,
    CustomerUsageObject: CustomerUsageObjectSchema,
    CustomerWalletCreateInput: CustomerWalletCreateInputSchema,
    CustomersPaginated: CustomersPaginatedSchema,
    ErrorDetailObject: ErrorDetailObjectSchema,
    FeeAmountDetails: FeeAmountDetailsSchema,
    FeeAppliedTaxObject: FeeAppliedTaxObjectSchema,
    FeeObject: FeeObjectSchema,
    IntegrationCustomer: IntegrationCustomerSchema,
    InvoiceAppliedInvoiceCustomSectionObject: InvoiceAppliedInvoiceCustomSectionObjectSchema,
    InvoiceAppliedTaxObject: InvoiceAppliedTaxObjectSchema,
    InvoiceBaseObject: InvoiceBaseObjectSchema,
    InvoiceCustomSectionInput: InvoiceCustomSectionInputSchema,
    InvoiceCustomSectionObject: InvoiceCustomSectionObjectSchema,
    InvoiceMetadataObject: InvoiceMetadataObjectSchema,
    InvoiceObject: InvoiceObjectSchema,
    InvoicesPaginated: InvoicesPaginatedSchema,
    MetadataInput: MetadataInputSchema,
    MetadataObject: MetadataObjectSchema,
    PaginationMeta: PaginationMetaSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethodObject: PaymentMethodObjectSchema,
    PaymentMethodReference: PaymentMethodReferenceSchema,
    PaymentMethodsPaginated: PaymentMethodsPaginatedSchema,
    PaymentObject: PaymentObjectSchema,
    PaymentRequestObject: PaymentRequestObjectSchema,
    PaymentRequestsPaginated: PaymentRequestsPaginatedSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    PaymentsPaginated: PaymentsPaginatedSchema,
    PresentationBreakdownsObject: PresentationBreakdownsObjectSchema,
    PricingUnitDetailsObject: PricingUnitDetailsObjectSchema,
    ProjectedUsagePricingUnitDetailsObject: ProjectedUsagePricingUnitDetailsObjectSchema,
    SubscriptionActivationRuleObject: SubscriptionActivationRuleObjectSchema,
    SubscriptionObject: SubscriptionObjectSchema,
    SubscriptionsPaginated: SubscriptionsPaginatedSchema,
    TaxCodes: TaxCodesSchema,
    TaxObject: TaxObjectSchema,
    Timezone: TimezoneSchema,
    TimezoneOrNull: TimezoneOrNullSchema,
    UsagePricingUnitDetailsObject: UsagePricingUnitDetailsObjectSchema,
    UsageThresholdObject: UsageThresholdObjectSchema,
    Wallet: WalletSchema,
    WalletAlert: WalletAlertSchema,
    WalletAlertBatchCreateInput: WalletAlertBatchCreateInputSchema,
    WalletAlertCreateInput: WalletAlertCreateInputSchema,
    WalletAlertObject: WalletAlertObjectSchema,
    WalletAlertUpdateInput: WalletAlertUpdateInputSchema,
    WalletAlerts: WalletAlertsSchema,
    WalletBaseInput: WalletBaseInputSchema,
    WalletFeeTypeEnum: WalletFeeTypeEnumSchema,
    WalletMetadataResponse: WalletMetadataResponseSchema,
    WalletObject: WalletObjectSchema,
    WalletRecurringTransactionRule: WalletRecurringTransactionRuleSchema,
    WalletUpdateInput: WalletUpdateInputSchema,
    WalletsPaginated: WalletsPaginatedSchema,
  })
  .get('/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomersModel.findAllCustomersQuery,
    response: {
      200: 'CustomersPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['customers'],
      summary: 'List all customers',
      description: 'This endpoint retrieves all existing customers.',
      operationId: 'findAllCustomers',
    },
  })
  .post('/customers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerCreateInput',
    response: {
      200: 'Customer',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['customers'],
      summary: 'Create a customer',
      description:
        'This endpoint creates a customer. When a customer with the same `external_id` already exists, it is updated instead, and only the fields present in the payload are changed.',
      operationId: 'createCustomer',
    },
  })
  .get('/customers/:external_customer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findCustomerParams,
    response: {
      200: 'Customer',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['customers'],
      summary: 'Retrieve a customer',
      description: 'This endpoint retrieves an existing customer.',
      operationId: 'findCustomer',
    },
  })
  .delete('/customers/:external_customer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.destroyCustomerParams,
    response: {
      200: 'Customer',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['customers'],
      summary: 'Delete a customer',
      description: 'This endpoint deletes an existing customer.',
      operationId: 'destroyCustomer',
    },
  })
  .get('/customers/:external_customer_id/applied_coupons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomerAppliedCouponsParams,
    query: CustomersModel.findAllCustomerAppliedCouponsQuery,
    response: {
      200: 'AppliedCouponsPaginated',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['customers', 'coupons'],
      summary: "List all customer's applied coupons",
      description: 'This endpoint is used to list all applied coupons for a customer.',
      operationId: 'findAllCustomerAppliedCoupons',
    },
  })
  .delete(
    '/customers/:external_customer_id/applied_coupons/:applied_coupon_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CustomersModel.deleteAppliedCouponParams,
      response: { 200: 'AppliedCoupon', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
      detail: {
        tags: ['coupons', 'customers'],
        summary: 'Delete an applied coupon',
        description:
          'This endpoint is used to delete a specific coupon that has been applied to a customer.',
        operationId: 'deleteAppliedCoupon',
      },
    },
  )
  .get('/customers/:external_customer_id/credit_notes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomerCreditNotesParams,
    query: CustomersModel.findAllCustomerCreditNotesQuery,
    response: {
      200: 'CreditNotesPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['customers', 'credit_notes'],
      summary: "List all customer's credit notes",
      description: 'This endpoint lists all existing credit notes for a customer.',
      operationId: 'findAllCustomerCreditNotes',
    },
  })
  .get('/customers/:external_customer_id/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomerInvoicesParams,
    query: CustomersModel.findAllCustomerInvoicesQuery,
    response: {
      200: 'InvoicesPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['customers', 'invoices'],
      summary: "List all customer's invoices",
      description: 'This endpoint is used for retrieving all invoices of a customer.',
      operationId: 'findAllCustomerInvoices',
    },
  })
  .get('/customers/:external_customer_id/payments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomerPaymentsParams,
    query: CustomersModel.findAllCustomerPaymentsQuery,
    response: {
      200: 'PaymentsPaginated',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['customers', 'payments'],
      summary: "List all customer's payments",
      description: 'This endpoint is used to list all payments of a customer',
      operationId: 'findAllCustomerPayments',
    },
  })
  .get('/customers/:external_customer_id/payment_requests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomerPaymentRequestsParams,
    query: CustomersModel.findAllCustomerPaymentRequestsQuery,
    response: {
      200: 'PaymentRequestsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['customers', 'payment_requests'],
      summary: "List all customer's payment requests",
      description: 'This endpoint is used to list all existing payment requests of a customer.',
      operationId: 'findAllCustomerPaymentRequests',
    },
  })
  .get('/customers/:external_customer_id/portal_url', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomerPortalUrlParams,
    response: {
      200: CustomersModel.getCustomerPortalUrlResponse200,
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['customers'],
      summary: 'Get a customer portal URL',
      description:
        'Retrieves an embeddable link for displaying a customer portal.\n\nThis endpoint allows you to fetch the URL that can be embedded to provide customers access to a dedicated portal.\n\nThe portal lets the customer update their information and top up their wallets, so when API key permissions are enabled, the API key needs the `write` permission on `customer`.',
      operationId: 'getCustomerPortalUrl',
    },
  })
  .get('/customers/:external_customer_id/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomerSubscriptionsParams,
    query: CustomersModel.findAllCustomerSubscriptionsQuery,
    response: {
      200: 'SubscriptionsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['customers', 'subscriptions'],
      summary: "List all customer's subscriptions",
      description: 'This endpoint retrieves all active subscriptions for a customer.',
      operationId: 'findAllCustomerSubscriptions',
    },
  })
  .get('/customers/:external_customer_id/wallets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomerWalletsParams,
    query: CustomersModel.findAllCustomerWalletsQuery,
    response: {
      200: 'WalletsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: "List all customer's wallets",
      description: 'This endpoint is used to list all wallets with prepaid credits of a customer.',
      operationId: 'findAllCustomerWallets',
    },
  })
  .post('/customers/:external_customer_id/wallets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.createCustomerWalletParams,
    body: 'CustomerWalletCreateInput',
    response: {
      200: 'Wallet',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Create a wallet',
      description:
        'This endpoint is used to create a wallet with prepaid credits. The customer comes from the path, so the body takes no `external_customer_id`.',
      operationId: 'createCustomerWallet',
    },
  })
  .get('/customers/:external_customer_id/wallets/:wallet_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findCustomerWalletParams,
    response: {
      200: 'Wallet',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Retrieve a wallet',
      description: 'This endpoint is used to retrieve an existing wallet with prepaid credits.',
      operationId: 'findCustomerWallet',
    },
  })
  .put('/customers/:external_customer_id/wallets/:wallet_code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateCustomerWalletParams,
    body: 'WalletUpdateInput',
    response: {
      200: 'Wallet',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Update a wallet',
      description:
        'This endpoint is used to update an existing wallet with prepaid credits. A terminated wallet cannot be updated and returns a `422` error.',
      operationId: 'updateCustomerWallet',
    },
  })
  .delete('/customers/:external_customer_id/wallets/:wallet_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.destroyCustomerWalletParams,
    response: {
      200: 'Wallet',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Terminate a wallet',
      description: 'This endpoint is used to terminate an existing wallet with prepaid credits.',
      operationId: 'destroyCustomerWallet',
    },
  })
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CustomersModel.replaceCustomerWalletMetadataParams,
      body: 'WalletMetadataResponse',
      response: {
        200: 'WalletMetadataResponse',
        401: 'ApiErrorUnauthorized',
        404: 'ApiErrorNotFound',
        422: 'ApiErrorUnprocessableEntity',
      },
      detail: {
        tags: ['wallets'],
        summary: 'Replace wallet metadata',
        description:
          'This endpoint replaces all existing metadata on a wallet with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
        operationId: 'replaceCustomerWalletMetadata',
      },
    },
  )
  .delete('/customers/:external_customer_id/wallets/:wallet_code/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.deleteAllCustomerWalletMetadataParams,
    response: {
      200: 'WalletMetadataResponse',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Delete all wallet metadata',
      description: 'This endpoint removes all metadata from a wallet.',
      operationId: 'deleteAllCustomerWalletMetadata',
    },
  })
  .patch(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CustomersModel.mergeCustomerWalletMetadataParams,
      body: 'WalletMetadataResponse',
      response: {
        200: 'WalletMetadataResponse',
        401: 'ApiErrorUnauthorized',
        404: 'ApiErrorNotFound',
        422: 'ApiErrorUnprocessableEntity',
      },
      detail: {
        tags: ['wallets'],
        summary: 'Merge wallet metadata',
        description:
          'This endpoint merges the provided metadata with existing metadata on the wallet.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
        operationId: 'mergeCustomerWalletMetadata',
      },
    },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata/:key',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CustomersModel.deleteCustomerWalletMetadataKeyParams,
      response: {
        200: 'WalletMetadataResponse',
        401: 'ApiErrorUnauthorized',
        404: 'ApiErrorNotFound',
      },
      detail: {
        tags: ['wallets'],
        summary: 'Delete a metadata key',
        description: 'This endpoint removes a single metadata key from a wallet.',
        operationId: 'deleteCustomerWalletMetadataKey',
      },
    },
  )
  .get('/customers/:external_customer_id/wallets/:wallet_code/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomerWalletAlertsParams,
    query: CustomersModel.getCustomerWalletAlertsQuery,
    response: {
      200: 'WalletAlerts',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'List wallet alerts',
      description: 'This endpoint enables the retrieval of all alerts for a wallet.',
      operationId: 'getCustomerWalletAlerts',
    },
  })
  .post('/customers/:external_customer_id/wallets/:wallet_code/alerts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.createCustomerWalletAlertParams,
    body: CustomersModel.createCustomerWalletAlertBody,
    response: {
      200: CustomersModel.createCustomerWalletAlertResponse200,
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Create wallet alert(s)',
      description:
        'This endpoint allows you to create new alerts for a wallet. Send a single alert object wrapped in `alert` key to create one alert, or an array of alert objects wrapped in `alerts` key to create multiple alerts atomically.',
      operationId: 'createCustomerWalletAlert',
    },
  })
  .delete('/customers/:external_customer_id/wallets/:wallet_code/alerts', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.deleteAllCustomerWalletAlertsParams,
    response: {
      200: t.Void(),
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Delete all wallet alerts',
      description: 'This endpoint allows you to delete all alerts for a wallet.',
      operationId: 'deleteAllCustomerWalletAlerts',
    },
  })
  .get('/customers/:external_customer_id/wallets/:wallet_code/alerts/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomerWalletAlertParams,
    response: {
      200: 'WalletAlert',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Retrieve a wallet alert',
      description: 'This endpoint enables the retrieval of a specific alert for a wallet.',
      operationId: 'getCustomerWalletAlert',
    },
  })
  .put(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CustomersModel.updateCustomerWalletAlertParams,
      body: 'WalletAlertUpdateInput',
      response: {
        200: 'WalletAlert',
        400: 'ApiErrorBadRequest',
        401: 'ApiErrorUnauthorized',
        403: 'ApiErrorForbidden',
        404: 'ApiErrorNotFound',
        422: 'ApiErrorUnprocessableEntity',
      },
      detail: {
        tags: ['wallets'],
        summary: 'Update a wallet alert',
        description:
          'This endpoint allows you to update an existing alert for a wallet. A non-empty `thresholds` array replaces the whole set of thresholds on the alert. When `thresholds` is left out, or sent as an empty array, the thresholds already on the alert are kept. A threshold sent with a `code` it already had, and without `notify_on`, keeps the `notify_on` it had.',
        operationId: 'updateCustomerWalletAlert',
      },
    },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CustomersModel.deleteCustomerWalletAlertParams,
      response: {
        200: 'WalletAlert',
        401: 'ApiErrorUnauthorized',
        403: 'ApiErrorForbidden',
        404: 'ApiErrorNotFound',
      },
      detail: {
        tags: ['wallets'],
        summary: 'Delete a wallet alert',
        description: 'This endpoint allows you to delete an existing alert for a wallet.',
        operationId: 'deleteCustomerWalletAlert',
      },
    },
  )
  .get('/customers/:external_customer_id/current_usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findCustomerCurrentUsageParams,
    query: CustomersModel.findCustomerCurrentUsageQuery,
    response: {
      200: 'CustomerUsage',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
    },
    detail: {
      tags: ['customers'],
      summary: 'Retrieve customer current usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within the current period.',
      operationId: 'findCustomerCurrentUsage',
    },
  })
  .get('/customers/:external_customer_id/projected_usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findCustomerProjectedUsageParams,
    query: CustomersModel.findCustomerProjectedUsageQuery,
    response: {
      200: 'CustomerProjectedUsage',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
    },
    detail: {
      tags: ['customers'],
      summary: 'Retrieve customer current and projected usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within the current period. It also returns the projected usage for the current period based on the current usage.',
      operationId: 'findCustomerProjectedUsage',
    },
  })
  .get('/customers/:external_customer_id/past_usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomerPastUsageParams,
    query: CustomersModel.findAllCustomerPastUsageQuery,
    response: {
      200: 'CustomerPastUsage',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['customers'],
      summary: 'Retrieve customer past usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within past periods.',
      operationId: 'findAllCustomerPastUsage',
    },
  })
  .get('/customers/:external_customer_id/attributed_usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findCustomerAttributedUsageParams,
    query: CustomersModel.findCustomerAttributedUsageQuery,
    response: {
      200: 'AttributedUsage',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: CustomersModel.findCustomerAttributedUsageResponse422,
    },
    detail: {
      tags: ['customers'],
      summary: 'Retrieve customer attributed usage',
      description:
        'This endpoint retrieves the usage of an active subscription broken down by the values of a usage attribution type, one level of the account tree at a time. Only charges whose billable metric uses the `count_agg` or `sum_agg` aggregation and is not recurring are included. By default, the usage covers the current billing period, narrowed to its last 31 days when the period is longer.',
      operationId: 'findCustomerAttributedUsage',
    },
  })
  .post('/customers/:external_customer_id/checkout_url', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.generateCustomerCheckoutURLParams,
    response: {
      200: CustomersModel.generateCustomerCheckoutURLResponse200,
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['customers'],
      summary: 'Generate a Customer Payment Provider Checkout URL',
      description: 'This endpoint regenerates the Payment Provider Checkout URL of a Customer.',
      operationId: 'generateCustomerCheckoutURL',
    },
  })
  .get('/customers/:external_customer_id/payment_methods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.findAllCustomersPaymentMethodsParams,
    query: CustomersModel.findAllCustomersPaymentMethodsQuery,
    response: {
      200: 'PaymentMethodsPaginated',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['payment_methods'],
      summary: 'List all customer payment methods',
      description: 'This endpoint retrieves all payment methods of a customer.',
      operationId: 'findAllCustomersPaymentMethods',
    },
  })
  .put(
    '/customers/:external_customer_id/payment_methods/:lago_id/set_as_default',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CustomersModel.paymentMethodSetAsDefaultParams,
      response: {
        200: 'PaymentMethod',
        401: 'ApiErrorUnauthorized',
        404: 'ApiErrorNotFound',
        422: 'ApiErrorUnprocessableEntity',
      },
      detail: {
        tags: ['payment_methods'],
        summary: 'Set the payment method as default',
        description:
          "This endpoint sets a payment method as the customer's default one. It is the payment method Lago uses when a payment is triggered without an explicit one. Any other default payment method of the customer is unset.",
        operationId: 'paymentMethodSetAsDefault',
      },
    },
  )
  .delete('/customers/:external_customer_id/payment_methods/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.destroyPaymentMethodParams,
    response: { 200: 'PaymentMethod', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['payment_methods'],
      summary: 'Delete a payment method',
      description: 'This endpoint deletes a specific payment method for a customer.',
      operationId: 'destroyPaymentMethod',
    },
  })
