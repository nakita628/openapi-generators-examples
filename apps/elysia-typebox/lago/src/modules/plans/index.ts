import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  ApplicableUsageThresholdSchema,
  ChargeSchema,
  ChargeCreateInputSchema,
  ChargeDeleteInputSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterDeleteInputSchema,
  ChargeFilterFullObjectSchema,
  ChargeFilterInputSchema,
  ChargeFilterObjectSchema,
  ChargeFilterResponseSchema,
  ChargeFilterUpdateInputSchema,
  ChargeFiltersPaginatedSchema,
  ChargeInputSchema,
  ChargeModelEnumSchema,
  ChargeObjectSchema,
  ChargeObjectPropertiesSchema,
  ChargeOverridableInputSchema,
  ChargePropertiesSchema,
  ChargeUpdateInputSchema,
  ChargesPaginatedSchema,
  CurrencySchema,
  EntitlementUpdateInputSchema,
  FeaturePrivilegeObjectSchema,
  FixedChargeSchema,
  FixedChargeCreateInputSchema,
  FixedChargeDeleteInputSchema,
  FixedChargeInputSchema,
  FixedChargeModelEnumSchema,
  FixedChargeObjectSchema,
  FixedChargeOverridableInputSchema,
  FixedChargePropertiesSchema,
  FixedChargeUpdateInputSchema,
  FixedChargesPaginatedSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  MinimumCommitmentInputSchema,
  MinimumCommitmentObjectSchema,
  PaginationMetaSchema,
  PlanSchema,
  PlanCreateInputSchema,
  PlanEntitlementSchema,
  PlanEntitlementObjectSchema,
  PlanEntitlementPrivilegeObjectSchema,
  PlanEntitlementsSchema,
  PlanMetadataResponseSchema,
  PlanObjectSchema,
  PlanUpdateInputSchema,
  PlansPaginatedSchema,
  TaxCodesSchema,
  TaxObjectSchema,
  UsageThresholdInputSchema,
  UsageThresholdObjectSchema,
} from '../../components/schemas'
import { PlansModel } from './model'

export const plans = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    ApplicableUsageThreshold: ApplicableUsageThresholdSchema,
    Charge: ChargeSchema,
    ChargeCreateInput: ChargeCreateInputSchema,
    ChargeDeleteInput: ChargeDeleteInputSchema,
    ChargeFilterCreateInput: ChargeFilterCreateInputSchema,
    ChargeFilterDeleteInput: ChargeFilterDeleteInputSchema,
    ChargeFilterFullObject: ChargeFilterFullObjectSchema,
    ChargeFilterInput: ChargeFilterInputSchema,
    ChargeFilterObject: ChargeFilterObjectSchema,
    ChargeFilterResponse: ChargeFilterResponseSchema,
    ChargeFilterUpdateInput: ChargeFilterUpdateInputSchema,
    ChargeFiltersPaginated: ChargeFiltersPaginatedSchema,
    ChargeInput: ChargeInputSchema,
    ChargeModelEnum: ChargeModelEnumSchema,
    ChargeObject: ChargeObjectSchema,
    ChargeObjectProperties: ChargeObjectPropertiesSchema,
    ChargeOverridableInput: ChargeOverridableInputSchema,
    ChargeProperties: ChargePropertiesSchema,
    ChargeUpdateInput: ChargeUpdateInputSchema,
    ChargesPaginated: ChargesPaginatedSchema,
    Currency: CurrencySchema,
    EntitlementUpdateInput: EntitlementUpdateInputSchema,
    FeaturePrivilegeObject: FeaturePrivilegeObjectSchema,
    FixedCharge: FixedChargeSchema,
    FixedChargeCreateInput: FixedChargeCreateInputSchema,
    FixedChargeDeleteInput: FixedChargeDeleteInputSchema,
    FixedChargeInput: FixedChargeInputSchema,
    FixedChargeModelEnum: FixedChargeModelEnumSchema,
    FixedChargeObject: FixedChargeObjectSchema,
    FixedChargeOverridableInput: FixedChargeOverridableInputSchema,
    FixedChargeProperties: FixedChargePropertiesSchema,
    FixedChargeUpdateInput: FixedChargeUpdateInputSchema,
    FixedChargesPaginated: FixedChargesPaginatedSchema,
    MetadataInput: MetadataInputSchema,
    MetadataObject: MetadataObjectSchema,
    MinimumCommitmentInput: MinimumCommitmentInputSchema,
    MinimumCommitmentObject: MinimumCommitmentObjectSchema,
    PaginationMeta: PaginationMetaSchema,
    Plan: PlanSchema,
    PlanCreateInput: PlanCreateInputSchema,
    PlanEntitlement: PlanEntitlementSchema,
    PlanEntitlementObject: PlanEntitlementObjectSchema,
    PlanEntitlementPrivilegeObject: PlanEntitlementPrivilegeObjectSchema,
    PlanEntitlements: PlanEntitlementsSchema,
    PlanMetadataResponse: PlanMetadataResponseSchema,
    PlanObject: PlanObjectSchema,
    PlanUpdateInput: PlanUpdateInputSchema,
    PlansPaginated: PlansPaginatedSchema,
    TaxCodes: TaxCodesSchema,
    TaxObject: TaxObjectSchema,
    UsageThresholdInput: UsageThresholdInputSchema,
    UsageThresholdObject: UsageThresholdObjectSchema,
  })
  .get('/plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlansModel.findAllPlansQuery,
    response: { 200: 'PlansPaginated', 401: 'ApiErrorUnauthorized' },
    detail: {
      tags: ['plans'],
      summary: 'List all plans',
      description: 'This endpoint retrieves all existing plans.',
      operationId: 'findAllPlans',
    },
  })
  .post('/plans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlanCreateInput',
    response: {
      200: 'Plan',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Create a plan',
      description:
        'This endpoint creates a plan with subscription and usage-based charges. It supports flexible billing cadence (in-advance or in-arrears) and allows for both recurring and metered charges.',
      operationId: 'createPlan',
    },
  })
  .get('/plans/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findPlanParams,
    response: { 200: 'Plan', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Retrieve a plan',
      description: 'This endpoint retrieves a specific plan.',
      operationId: 'findPlan',
    },
  })
  .put('/plans/:code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.updatePlanParams,
    body: 'PlanUpdateInput',
    response: {
      200: 'Plan',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Update a plan',
      description:
        'This endpoint updates a specific plan with subscription and usage-based charges. It supports flexible billing cadence (in-advance or in-arrears) and allows for both recurring and metered charges.',
      operationId: 'updatePlan',
    },
  })
  .delete('/plans/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.destroyPlanParams,
    response: { 200: 'Plan', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Delete a plan',
      description:
        'This endpoint deletes a specific plan. Note that this plan could be associated with active subscriptions.',
      operationId: 'destroyPlan',
    },
  })
  .get('/plans/:code/entitlements', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findAllEntitlementsParams,
    response: { 200: 'PlanEntitlements', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['entitlements'],
      summary: 'List all entitlements',
      description: 'This endpoint retrieves all entitlements for a specific plan.',
      operationId: 'findAllEntitlements',
    },
  })
  .post('/plans/:code/entitlements', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.createEntitlementParams,
    body: 'EntitlementUpdateInput',
    response: {
      200: 'PlanEntitlements',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['entitlements'],
      summary: 'Create an entitlement',
      description:
        'This endpoint creates new entitlements by adding features to a plan. Note that all existing entitlements will be deleted and replaced by the ones provided. Sending an empty `entitlements` object, or omitting the key, therefore removes every entitlement of the plan. To add a new entitlement without removing the existing ones, use PATCH. The feature must exist and all privileges must be valid for the feature.',
      operationId: 'createEntitlement',
    },
  })
  .patch('/plans/:code/entitlements', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.updateEntitlementParams,
    body: 'EntitlementUpdateInput',
    response: {
      200: 'PlanEntitlements',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['entitlements'],
      summary: 'Partial update of an entitlement',
      description:
        "This accepts a list of entitlements to update. If the feature isn't part of the plan yet, it's added with all the privileges from the payload. If the feature is already part of the plan, the privilege and values are updated or added. All privileges must be valid for the feature. All features and privileges not part of the payload are left untouched. To remove privileges or features, use the DELETE endpoints.",
      operationId: 'updateEntitlement',
    },
  })
  .get('/plans/:code/entitlements/:feature_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findEntitlementParams,
    response: { 200: 'PlanEntitlement', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['entitlements'],
      summary: 'Retrieve an entitlement',
      description: 'This endpoint retrieves a specific entitlement for a plan.',
      operationId: 'findEntitlement',
    },
  })
  .delete('/plans/:code/entitlements/:feature_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.destroyEntitlementParams,
    response: { 200: 'PlanEntitlement', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['entitlements'],
      summary: 'Delete an entitlement',
      description:
        'This endpoint deletes an existing entitlement by removing the feature from the plan.',
      operationId: 'destroyEntitlement',
    },
  })
  .delete(
    '/plans/:code/entitlements/:feature_code/privileges/:privilege_code',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PlansModel.removeEntitlementPrivilegeParams,
      response: { 200: 'PlanEntitlement', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
      detail: {
        tags: ['entitlements'],
        summary: 'Remove a privilege from an entitlement',
        description:
          'This endpoint removes a specific privilege and its value from an entitlement. The privilege remains untouched on the original feature.',
        operationId: 'removeEntitlementPrivilege',
      },
    },
  )
  .post('/plans/:code/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.replacePlanMetadataParams,
    body: 'PlanMetadataResponse',
    response: {
      200: 'PlanMetadataResponse',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Replace plan metadata',
      description:
        'This endpoint replaces all existing metadata on a plan with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      operationId: 'replacePlanMetadata',
    },
  })
  .delete('/plans/:code/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.deleteAllPlanMetadataParams,
    response: { 200: 'PlanMetadataResponse', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Delete all plan metadata',
      description: 'This endpoint removes all metadata from a plan.',
      operationId: 'deleteAllPlanMetadata',
    },
  })
  .patch('/plans/:code/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.mergePlanMetadataParams,
    body: 'PlanMetadataResponse',
    response: {
      200: 'PlanMetadataResponse',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Merge plan metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the plan.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      operationId: 'mergePlanMetadata',
    },
  })
  .delete('/plans/:code/metadata/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.deletePlanMetadataKeyParams,
    response: { 200: 'PlanMetadataResponse', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a plan.',
      operationId: 'deletePlanMetadataKey',
    },
  })
  .get('/plans/:code/charges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findAllPlanChargesParams,
    query: PlansModel.findAllPlanChargesQuery,
    response: { 200: 'ChargesPaginated', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'List all charges for a plan',
      description: 'This endpoint retrieves all charges for a specific plan.',
      operationId: 'findAllPlanCharges',
    },
  })
  .post('/plans/:code/charges', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.createPlanChargeParams,
    body: 'ChargeCreateInput',
    response: {
      200: 'Charge',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Create a charge',
      description: 'This endpoint creates a new charge for a specific plan.',
      operationId: 'createPlanCharge',
    },
  })
  .get('/plans/:code/charges/:charge_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findPlanChargeParams,
    response: { 200: 'Charge', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Retrieve a charge',
      description: 'This endpoint retrieves a specific charge for a plan.',
      operationId: 'findPlanCharge',
    },
  })
  .put('/plans/:code/charges/:charge_code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.updatePlanChargeParams,
    body: 'ChargeUpdateInput',
    response: {
      200: 'Charge',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Update a charge',
      description:
        'This endpoint updates a specific charge for a plan.\n\nThe payload replaces the charge configuration: `charge_model` must be sent on every update, and `invoice_display_name` is cleared when it is left out.\n\nOnce the plan is attached to a subscription, only `invoice_display_name`, `properties`, `filters`, `tax_codes`, `applied_pricing_unit` and `accepts_target_wallet` are applied. The other fields are ignored.',
      operationId: 'updatePlanCharge',
    },
  })
  .delete('/plans/:code/charges/:charge_code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.destroyPlanChargeParams,
    body: 'ChargeDeleteInput',
    response: { 200: 'Charge', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Delete a charge',
      description: 'This endpoint deletes a specific charge from a plan.',
      operationId: 'destroyPlanCharge',
    },
  })
  .get('/plans/:code/charges/:charge_code/filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findAllPlanChargeFiltersParams,
    query: PlansModel.findAllPlanChargeFiltersQuery,
    response: {
      200: 'ChargeFiltersPaginated',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['plans'],
      summary: 'List all filters for a charge',
      description: 'This endpoint retrieves all filters for a specific charge.',
      operationId: 'findAllPlanChargeFilters',
    },
  })
  .post('/plans/:code/charges/:charge_code/filters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.createPlanChargeFilterParams,
    body: 'ChargeFilterCreateInput',
    response: {
      200: 'ChargeFilterResponse',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Create a charge filter',
      description: 'This endpoint creates a new filter for a specific charge.',
      operationId: 'createPlanChargeFilter',
    },
  })
  .get('/plans/:code/charges/:charge_code/filters/:filter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findPlanChargeFilterParams,
    response: { 200: 'ChargeFilterResponse', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Retrieve a charge filter',
      description: 'This endpoint retrieves a specific filter for a charge.',
      operationId: 'findPlanChargeFilter',
    },
  })
  .put('/plans/:code/charges/:charge_code/filters/:filter_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.updatePlanChargeFilterParams,
    body: 'ChargeFilterUpdateInput',
    response: {
      200: 'ChargeFilterResponse',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Update a charge filter',
      description: 'This endpoint updates a specific filter for a charge.',
      operationId: 'updatePlanChargeFilter',
    },
  })
  .delete('/plans/:code/charges/:charge_code/filters/:filter_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.destroyPlanChargeFilterParams,
    body: 'ChargeFilterDeleteInput',
    response: { 200: 'ChargeFilterResponse', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Delete a charge filter',
      description: 'This endpoint deletes a specific filter from a charge.',
      operationId: 'destroyPlanChargeFilter',
    },
  })
  .get('/plans/:code/fixed_charges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findAllPlanFixedChargesParams,
    query: PlansModel.findAllPlanFixedChargesQuery,
    response: {
      200: 'FixedChargesPaginated',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['plans'],
      summary: 'List all fixed charges for a plan',
      description: 'This endpoint retrieves all fixed charges for a specific plan.',
      operationId: 'findAllPlanFixedCharges',
    },
  })
  .post('/plans/:code/fixed_charges', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.createPlanFixedChargeParams,
    body: 'FixedChargeCreateInput',
    response: {
      200: 'FixedCharge',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Create a fixed charge',
      description: 'This endpoint creates a new fixed charge for a specific plan.',
      operationId: 'createPlanFixedCharge',
    },
  })
  .get('/plans/:code/fixed_charges/:fixed_charge_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlansModel.findPlanFixedChargeParams,
    response: { 200: 'FixedCharge', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Retrieve a fixed charge',
      description: 'This endpoint retrieves a specific fixed charge for a plan.',
      operationId: 'findPlanFixedCharge',
    },
  })
  .put('/plans/:code/fixed_charges/:fixed_charge_code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.updatePlanFixedChargeParams,
    body: 'FixedChargeUpdateInput',
    response: {
      200: 'FixedCharge',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['plans'],
      summary: 'Update a fixed charge',
      description:
        'This endpoint updates a specific fixed charge for a plan.\n\nThe payload replaces the fixed charge configuration: `units` and `charge_model` must be sent on every update, and `invoice_display_name` is cleared when it is left out.\n\nOnce the plan is attached to a subscription, `code` and `charge_model` are ignored.',
      operationId: 'updatePlanFixedCharge',
    },
  })
  .delete('/plans/:code/fixed_charges/:fixed_charge_code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.destroyPlanFixedChargeParams,
    body: 'FixedChargeDeleteInput',
    response: { 200: 'FixedCharge', 401: 'ApiErrorUnauthorized', 404: 'ApiErrorNotFound' },
    detail: {
      tags: ['plans'],
      summary: 'Delete a fixed charge',
      description: 'This endpoint deletes a specific fixed charge from a plan.',
      operationId: 'destroyPlanFixedCharge',
    },
  })
