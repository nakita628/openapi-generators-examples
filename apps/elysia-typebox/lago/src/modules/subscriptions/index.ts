import { Elysia, t } from 'elysia'
import {
  AlertSchema,
  AlertBaseInputSchema,
  AlertBatchCreateInputSchema,
  AlertCreateInputSchema,
  AlertObjectSchema,
  AlertThresholdBaseObjectSchema,
  AlertThresholdInputSchema,
  AlertThresholdObjectSchema,
  AlertUpdateInputSchema,
  AlertsSchema,
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  ApplicableUsageThresholdSchema,
  AppliedInvoiceCustomSectionObjectSchema,
  BillableMetricFilterObjectSchema,
  BillableMetricObjectSchema,
  ChargeSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterFullObjectSchema,
  ChargeFilterInputSchema,
  ChargeFilterObjectSchema,
  ChargeFilterResponseSchema,
  ChargeFilterUpdateInputSchema,
  ChargeFiltersPaginatedSchema,
  ChargeModelEnumSchema,
  ChargeObjectSchema,
  ChargeObjectPropertiesSchema,
  ChargeOverridableInputSchema,
  ChargePropertiesSchema,
  ChargesPaginatedSchema,
  CurrencySchema,
  EntitlementUpdateInputSchema,
  FeaturePrivilegeObjectSchema,
  FixedChargeSchema,
  FixedChargeObjectSchema,
  FixedChargeOverridableInputSchema,
  FixedChargePropertiesSchema,
  FixedChargesPaginatedSchema,
  InvoiceCustomSectionInputSchema,
  InvoiceCustomSectionObjectSchema,
  LifetimeUsageSchema,
  LifetimeUsageInputSchema,
  LifetimeUsageObjectSchema,
  LifetimeUsageThresholdObjectSchema,
  MetadataObjectSchema,
  MinimumCommitmentInputSchema,
  MinimumCommitmentObjectSchema,
  PaginationMetaSchema,
  PaymentMethodReferenceSchema,
  PaymentTermObjectSchema,
  PlanEntitlementSchema,
  PlanEntitlementObjectSchema,
  PlanEntitlementPrivilegeObjectSchema,
  PlanObjectSchema,
  PlanOverridesObjectSchema,
  SubscriptionActivationRuleInputSchema,
  SubscriptionActivationRuleObjectSchema,
  SubscriptionChargeOverrideSchema,
  SubscriptionCreateInputSchema,
  SubscriptionEntitlementObjectSchema,
  SubscriptionEntitlementPrivilegeObjectSchema,
  SubscriptionEntitlementsSchema,
  SubscriptionExtendedSchema,
  SubscriptionFixedChargeOverrideSchema,
  SubscriptionObjectSchema,
  SubscriptionObjectExtendedSchema,
  SubscriptionUpdateInputSchema,
  SubscriptionsPaginatedSchema,
  TaxCodesSchema,
  TaxObjectSchema,
  UsageThresholdInputSchema,
  UsageThresholdObjectSchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    Alert: AlertSchema,
    AlertBaseInput: AlertBaseInputSchema,
    AlertBatchCreateInput: AlertBatchCreateInputSchema,
    AlertCreateInput: AlertCreateInputSchema,
    AlertObject: AlertObjectSchema,
    AlertThresholdBaseObject: AlertThresholdBaseObjectSchema,
    AlertThresholdInput: AlertThresholdInputSchema,
    AlertThresholdObject: AlertThresholdObjectSchema,
    AlertUpdateInput: AlertUpdateInputSchema,
    Alerts: AlertsSchema,
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotAllowed: ApiErrorNotAllowedSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    ApplicableUsageThreshold: ApplicableUsageThresholdSchema,
    AppliedInvoiceCustomSectionObject: AppliedInvoiceCustomSectionObjectSchema,
    BillableMetricFilterObject: BillableMetricFilterObjectSchema,
    BillableMetricObject: BillableMetricObjectSchema,
    Charge: ChargeSchema,
    ChargeFilterCreateInput: ChargeFilterCreateInputSchema,
    ChargeFilterFullObject: ChargeFilterFullObjectSchema,
    ChargeFilterInput: ChargeFilterInputSchema,
    ChargeFilterObject: ChargeFilterObjectSchema,
    ChargeFilterResponse: ChargeFilterResponseSchema,
    ChargeFilterUpdateInput: ChargeFilterUpdateInputSchema,
    ChargeFiltersPaginated: ChargeFiltersPaginatedSchema,
    ChargeModelEnum: ChargeModelEnumSchema,
    ChargeObject: ChargeObjectSchema,
    ChargeObjectProperties: ChargeObjectPropertiesSchema,
    ChargeOverridableInput: ChargeOverridableInputSchema,
    ChargeProperties: ChargePropertiesSchema,
    ChargesPaginated: ChargesPaginatedSchema,
    Currency: CurrencySchema,
    EntitlementUpdateInput: EntitlementUpdateInputSchema,
    FeaturePrivilegeObject: FeaturePrivilegeObjectSchema,
    FixedCharge: FixedChargeSchema,
    FixedChargeObject: FixedChargeObjectSchema,
    FixedChargeOverridableInput: FixedChargeOverridableInputSchema,
    FixedChargeProperties: FixedChargePropertiesSchema,
    FixedChargesPaginated: FixedChargesPaginatedSchema,
    InvoiceCustomSectionInput: InvoiceCustomSectionInputSchema,
    InvoiceCustomSectionObject: InvoiceCustomSectionObjectSchema,
    LifetimeUsage: LifetimeUsageSchema,
    LifetimeUsageInput: LifetimeUsageInputSchema,
    LifetimeUsageObject: LifetimeUsageObjectSchema,
    LifetimeUsageThresholdObject: LifetimeUsageThresholdObjectSchema,
    MetadataObject: MetadataObjectSchema,
    MinimumCommitmentInput: MinimumCommitmentInputSchema,
    MinimumCommitmentObject: MinimumCommitmentObjectSchema,
    PaginationMeta: PaginationMetaSchema,
    PaymentMethodReference: PaymentMethodReferenceSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    PlanEntitlement: PlanEntitlementSchema,
    PlanEntitlementObject: PlanEntitlementObjectSchema,
    PlanEntitlementPrivilegeObject: PlanEntitlementPrivilegeObjectSchema,
    PlanObject: PlanObjectSchema,
    PlanOverridesObject: PlanOverridesObjectSchema,
    SubscriptionActivationRuleInput: SubscriptionActivationRuleInputSchema,
    SubscriptionActivationRuleObject: SubscriptionActivationRuleObjectSchema,
    SubscriptionChargeOverride: SubscriptionChargeOverrideSchema,
    SubscriptionCreateInput: SubscriptionCreateInputSchema,
    SubscriptionEntitlementObject: SubscriptionEntitlementObjectSchema,
    SubscriptionEntitlementPrivilegeObject: SubscriptionEntitlementPrivilegeObjectSchema,
    SubscriptionEntitlements: SubscriptionEntitlementsSchema,
    SubscriptionExtended: SubscriptionExtendedSchema,
    SubscriptionFixedChargeOverride: SubscriptionFixedChargeOverrideSchema,
    SubscriptionObject: SubscriptionObjectSchema,
    SubscriptionObjectExtended: SubscriptionObjectExtendedSchema,
    SubscriptionUpdateInput: SubscriptionUpdateInputSchema,
    SubscriptionsPaginated: SubscriptionsPaginatedSchema,
    TaxCodes: TaxCodesSchema,
    TaxObject: TaxObjectSchema,
    UsageThresholdInput: UsageThresholdInputSchema,
    UsageThresholdObject: UsageThresholdObjectSchema,
  })
  .get('/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.findAllSubscriptionsQuery,
    response: {
      200: 'SubscriptionsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'List all subscriptions',
      description: 'This endpoint retrieves all active subscriptions.',
      operationId: 'findAllSubscriptions',
    },
  })
  .post('/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionCreateInput',
    response: {
      200: 'SubscriptionExtended',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Assign a plan to a customer',
      description:
        'This endpoint assigns a plan to a customer, creating or modifying a subscription. Ideal for initial subscriptions or plan changes (upgrades/downgrades).',
      operationId: 'createSubscription',
    },
  })
  .get('/subscriptions/:external_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.findSubscriptionParams,
    query: SubscriptionsModel.findSubscriptionQuery,
    response: {
      200: 'SubscriptionExtended',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Retrieve a subscription',
      description: 'This endpoint retrieves a specific subscription.',
      operationId: 'findSubscription',
    },
  })
  .put('/subscriptions/:external_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.updateSubscriptionParams,
    query: SubscriptionsModel.updateSubscriptionQuery,
    body: 'SubscriptionUpdateInput',
    response: {
      200: 'SubscriptionExtended',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Update a subscription',
      description: 'This endpoint allows you to update a subscription.',
      operationId: 'updateSubscription',
    },
  })
  .delete('/subscriptions/:external_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.destroySubscriptionParams,
    query: SubscriptionsModel.destroySubscriptionQuery,
    response: {
      200: 'SubscriptionExtended',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Terminate a subscription',
      description: 'This endpoint allows you to terminate a subscription.',
      operationId: 'destroySubscription',
    },
  })
  .get('/subscriptions/:external_id/lifetime_usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionLifetimeUsageParams,
    response: { 200: 'LifetimeUsage', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['subscriptions'],
      summary: 'Retrieve subscription lifetime usage',
      description: 'This endpoint enables the retrieval of the lifetime usage of a subscription.',
      operationId: 'getSubscriptionLifetimeUsage',
    },
  })
  .put('/subscriptions/:external_id/lifetime_usage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.updateSubscriptionLifetimeUsageParams,
    body: 'LifetimeUsageInput',
    response: {
      200: 'LifetimeUsage',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Update a subscription lifetime usage',
      description: 'This endpoint allows you to update the lifetime usage of a subscription.',
      operationId: 'updateSubscriptionLifetimeUsage',
    },
  })
  .get('/subscriptions/:external_id/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionAlertsParams,
    query: SubscriptionsModel.getSubscriptionAlertsQuery,
    response: {
      200: 'Alerts',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'List subscription alerts',
      description: 'This endpoint enables the retrieval of all alerts for a subscription.',
      operationId: 'getSubscriptionAlerts',
    },
  })
  .post('/subscriptions/:external_id/alerts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.createSubscriptionAlertParams,
    query: SubscriptionsModel.createSubscriptionAlertQuery,
    body: SubscriptionsModel.createSubscriptionAlertBody,
    response: {
      200: SubscriptionsModel.createSubscriptionAlertResponse200,
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Create subscription alert(s)',
      description:
        'This endpoint allows you to create alerts for a subscription. Send a single alert object wrapped in `alert` key to create one alert, or an array of alert objects wrapped in `alerts` key to create multiple alerts atomically.',
      operationId: 'createSubscriptionAlert',
    },
  })
  .delete('/subscriptions/:external_id/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.deleteAllSubscriptionAlertsParams,
    query: SubscriptionsModel.deleteAllSubscriptionAlertsQuery,
    response: {
      200: t.Void(),
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Delete all subscription alerts',
      description: 'This endpoint allows you to delete all alerts for a subscription.',
      operationId: 'deleteAllSubscriptionAlerts',
    },
  })
  .get('/subscriptions/:external_id/alerts/:code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionAlertParams,
    query: SubscriptionsModel.getSubscriptionAlertQuery,
    response: {
      200: 'Alert',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Retrieve a subscription alert',
      description: 'This endpoint enables the retrieval of a specific alert for a subscription.',
      operationId: 'getSubscriptionAlert',
    },
  })
  .put('/subscriptions/:external_id/alerts/:code', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.updateSubscriptionAlertParams,
    query: SubscriptionsModel.updateSubscriptionAlertQuery,
    body: 'AlertUpdateInput',
    response: {
      200: 'Alert',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Update a subscription alert',
      description:
        'This endpoint allows you to update an existing alert for a subscription. A non-empty `thresholds` array replaces the whole set of thresholds on the alert. When `thresholds` is left out, or sent as an empty array, the thresholds already on the alert are kept. A threshold sent with a `code` it already had, and without `notify_on`, keeps the `notify_on` it had.',
      operationId: 'updateSubscriptionAlert',
    },
  })
  .delete('/subscriptions/:external_id/alerts/:code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.deleteSubscriptionAlertParams,
    query: SubscriptionsModel.deleteSubscriptionAlertQuery,
    response: {
      200: 'Alert',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Delete a subscription alert',
      description: 'This endpoint allows you to delete an existing alert for a subscription.',
      operationId: 'deleteSubscriptionAlert',
    },
  })
  .get('/subscriptions/:external_id/entitlements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.findAllSubscriptionEntitlementsParams,
    query: SubscriptionsModel.findAllSubscriptionEntitlementsQuery,
    response: {
      200: 'SubscriptionEntitlements',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['entitlements'],
      summary: 'List all subscription entitlements',
      description:
        'This endpoint retrieves all entitlements for a specific subscription, including both plan entitlements and any subscription-specific overrides.',
      operationId: 'findAllSubscriptionEntitlements',
    },
  })
  .patch('/subscriptions/:external_id/entitlements', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.updateSubscriptionEntitlementsParams,
    query: SubscriptionsModel.updateSubscriptionEntitlementsQuery,
    body: 'EntitlementUpdateInput',
    response: {
      200: 'SubscriptionEntitlements',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['entitlements'],
      summary: 'Update subscription entitlements',
      description:
        "This accepts a list of entitlements to update. If the feature isn't part of the subscription yet, it's added with all the privileges from the payload. If the feature is already part of the subscription (via plan or via override), the privilege and values are updated or added. All privileges must be valid for the feature. All features and privileges not part of the payload are left untouched. To remove privileges or features, use the DELETE endpoints.",
      operationId: 'updateSubscriptionEntitlements',
    },
  })
  .delete('/subscriptions/:external_id/entitlements/:feature_code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.destroySubscriptionEntitlementParams,
    query: SubscriptionsModel.destroySubscriptionEntitlementQuery,
    response: {
      200: 'SubscriptionEntitlements',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['entitlements'],
      summary: 'Remove an entitlement from a subscription',
      description:
        'This endpoint removes a specific feature entitlement from a subscription. The plan keeps the feature and other subscriptions are not affected, but this subscription stops getting it. It returns the full list of entitlements remaining on the subscription.',
      operationId: 'destroySubscriptionEntitlement',
    },
  })
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code/privileges/:privilege_code',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: SubscriptionsModel.destroySubscriptionEntitlementPrivilegeParams,
      query: SubscriptionsModel.destroySubscriptionEntitlementPrivilegeQuery,
      response: {
        200: 'SubscriptionEntitlements',
        400: 'ApiErrorBadRequest',
        401: 'ApiErrorUnauthorized',
        404: 'ApiErrorNotFound',
      },
      detail: {
        tags: ['entitlements'],
        summary: 'Remove a privilege from a subscription entitlement override',
        description:
          'This endpoint removes a specific privilege from a subscription entitlement. The plan keeps the privilege and other subscriptions are not affected, but this subscription stops getting it. It returns the full list of entitlements remaining on the subscription.',
        operationId: 'destroySubscriptionEntitlementPrivilege',
      },
    },
  )
  .get('/subscriptions/:external_id/fixed_charges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.findAllSubscriptionFixedChargesParams,
    query: SubscriptionsModel.findAllSubscriptionFixedChargesQuery,
    response: {
      200: 'FixedChargesPaginated',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'List all fixed charges for a subscription',
      description:
        'This endpoint retrieves all effective fixed charges for a specific subscription.\nThe `units` of each fixed charge reflect any per-subscription unit override applied to the subscription; when no override exists, the plan-level units are returned.',
      operationId: 'findAllSubscriptionFixedCharges',
    },
  })
  .get('/subscriptions/:external_id/charges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.findAllSubscriptionChargesParams,
    query: SubscriptionsModel.findAllSubscriptionChargesQuery,
    response: { 200: 'ChargesPaginated', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['subscriptions'],
      summary: 'List all charges for a subscription',
      description:
        'This endpoint retrieves all effective charges for a specific subscription.\nIf the subscription has plan overrides with charge overrides, the overridden charges are returned.',
      operationId: 'findAllSubscriptionCharges',
    },
  })
  .get('/subscriptions/:external_id/charges/:charge_code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.findSubscriptionChargeParams,
    query: SubscriptionsModel.findSubscriptionChargeQuery,
    response: { 200: 'Charge', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['subscriptions'],
      summary: 'Retrieve a charge for a subscription',
      description:
        'This endpoint retrieves a specific effective charge for a subscription.\nIf the subscription has a plan override with a charge override, the overridden charge is returned.',
      operationId: 'findSubscriptionCharge',
    },
  })
  .put('/subscriptions/:external_id/charges/:charge_code', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.overrideSubscriptionChargeParams,
    query: SubscriptionsModel.overrideSubscriptionChargeQuery,
    body: 'SubscriptionChargeOverride',
    response: {
      200: 'Charge',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'Override a charge for a subscription',
      description:
        'This endpoint creates or updates a charge override for a specific subscription.\nIf the subscription does not have a plan override yet, one will be created automatically.\nThe charge override allows customizing specific charge properties (invoice_display_name, min_amount_cents, properties, filters, taxes, applied_pricing_unit) without affecting the original plan charge.\nThis is a premium feature.',
      operationId: 'overrideSubscriptionCharge',
    },
  })
  .get('/subscriptions/:external_id/charges/:charge_code/filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.findAllSubscriptionChargeFiltersParams,
    query: SubscriptionsModel.findAllSubscriptionChargeFiltersQuery,
    response: {
      200: 'ChargeFiltersPaginated',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['subscriptions'],
      summary: 'List all filters for a charge',
      description: 'This endpoint retrieves all filters for a specific charge on a subscription.',
      operationId: 'findAllSubscriptionChargeFilters',
    },
  })
  .post(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: SubscriptionsModel.createSubscriptionChargeFilterParams,
      query: SubscriptionsModel.createSubscriptionChargeFilterQuery,
      body: 'ChargeFilterCreateInput',
      response: {
        200: 'ChargeFilterResponse',
        400: 'ApiErrorBadRequest',
        401: 'ApiErrorUnauthorized',
        403: 'ApiErrorForbidden',
        404: 'ApiErrorNotFound',
        422: 'ApiErrorUnprocessableEntity',
      },
      detail: {
        tags: ['subscriptions'],
        summary: 'Create a charge filter',
        description:
          'This endpoint creates a new filter for a specific charge on a subscription.\nThis is a premium feature.',
        operationId: 'createSubscriptionChargeFilter',
      },
    },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: SubscriptionsModel.findSubscriptionChargeFilterParams,
      query: SubscriptionsModel.findSubscriptionChargeFilterQuery,
      response: {
        200: 'ChargeFilterResponse',
        401: 'ApiErrorUnauthorized',
        404: 'ApiErrorNotFound',
      },
      detail: {
        tags: ['subscriptions'],
        summary: 'Retrieve a charge filter',
        description: 'This endpoint retrieves a specific filter for a charge on a subscription.',
        operationId: 'findSubscriptionChargeFilter',
      },
    },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: SubscriptionsModel.updateSubscriptionChargeFilterParams,
      query: SubscriptionsModel.updateSubscriptionChargeFilterQuery,
      body: 'ChargeFilterUpdateInput',
      response: {
        200: 'ChargeFilterResponse',
        400: 'ApiErrorBadRequest',
        401: 'ApiErrorUnauthorized',
        403: 'ApiErrorForbidden',
        404: 'ApiErrorNotFound',
        422: 'ApiErrorUnprocessableEntity',
      },
      detail: {
        tags: ['subscriptions'],
        summary: 'Update a charge filter',
        description:
          'This endpoint updates a specific filter for a charge on a subscription.\nThis is a premium feature.',
        operationId: 'updateSubscriptionChargeFilter',
      },
    },
  )
  .delete(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: SubscriptionsModel.destroySubscriptionChargeFilterParams,
      query: SubscriptionsModel.destroySubscriptionChargeFilterQuery,
      response: {
        200: 'ChargeFilterResponse',
        401: 'ApiErrorUnauthorized',
        403: 'ApiErrorForbidden',
        404: 'ApiErrorNotFound',
      },
      detail: {
        tags: ['subscriptions'],
        summary: 'Delete a charge filter',
        description:
          'This endpoint deletes a specific filter from a charge on a subscription.\nThis is a premium feature.',
        operationId: 'destroySubscriptionChargeFilter',
      },
    },
  )
  .get('/subscriptions/:external_id/fixed_charges/:fixed_charge_code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.findSubscriptionFixedChargeParams,
    query: SubscriptionsModel.findSubscriptionFixedChargeQuery,
    response: { 200: 'FixedCharge', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['subscriptions'],
      summary: 'Retrieve a fixed charge for a subscription',
      description:
        'This endpoint retrieves a specific effective fixed charge for a subscription.\nThe `units` reflect any per-subscription unit override applied to the subscription; when no override exists, the plan-level units are returned.',
      operationId: 'findSubscriptionFixedCharge',
    },
  })
  .put(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: SubscriptionsModel.overrideSubscriptionFixedChargeParams,
      query: SubscriptionsModel.overrideSubscriptionFixedChargeQuery,
      body: 'SubscriptionFixedChargeOverride',
      response: {
        200: 'FixedCharge',
        400: 'ApiErrorBadRequest',
        401: 'ApiErrorUnauthorized',
        403: 'ApiErrorForbidden',
        404: 'ApiErrorNotFound',
        422: 'ApiErrorUnprocessableEntity',
      },
      detail: {
        tags: ['subscriptions'],
        summary: 'Override a fixed charge for a subscription',
        description:
          'This endpoint creates or updates a fixed charge override for a subscription, without affecting the original plan fixed charge.\nWhen the body contains only `units` (and optionally `apply_units_immediately`), the change is recorded as a per-subscription unit override. When the body also sets `invoice_display_name`, `properties`, or `tax_codes`, it is applied as a full plan override for the subscription instead.\nWith `apply_units_immediately: true` on a pay-in-advance fixed charge the change is billed mid-period; otherwise it takes effect at the next billing period.\nThis is a premium feature.',
        operationId: 'overrideSubscriptionFixedCharge',
      },
    },
  )
