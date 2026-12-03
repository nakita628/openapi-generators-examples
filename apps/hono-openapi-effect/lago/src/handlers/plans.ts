import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PlanEntitlementSchema,
  PlansPaginatedSchema,
  PlanCreateInputSchema,
  PlanSchema,
  PlanUpdateInputSchema,
  PlanEntitlementsSchema,
  EntitlementUpdateInputSchema,
  PlanMetadataResponseSchema,
  ChargesPaginatedSchema,
  ChargeCreateInputSchema,
  ChargeSchema,
  ChargeUpdateInputSchema,
  ChargeDeleteInputSchema,
  ChargeFiltersPaginatedSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterResponseSchema,
  ChargeFilterUpdateInputSchema,
  ChargeFilterDeleteInputSchema,
  FixedChargesPaginatedSchema,
  FixedChargeCreateInputSchema,
  FixedChargeSchema,
  FixedChargeUpdateInputSchema,
  FixedChargeDeleteInputSchema,
  UnauthorizedResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
    describeRoute({
      tags: ['plans'],
      summary: 'List all plans',
      description: 'This endpoint retrieves all existing plans.',
      operationId: 'findAllPlans',
      responses: {
        '200': {
          description: 'Plans',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlansPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans',
    describeRoute({
      tags: ['plans'],
      summary: 'Create a plan',
      description:
        'This endpoint creates a plan with subscription and usage-based charges. It supports flexible billing cadence (in-advance or in-arrears) and allows for both recurring and metered charges.',
      operationId: 'createPlan',
      responses: {
        '200': {
          description: 'Plan created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlanSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PlanCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code',
    describeRoute({
      tags: ['plans'],
      summary: 'Retrieve a plan',
      description: 'This endpoint retrieves a specific plan.',
      operationId: 'findPlan',
      responses: {
        '200': {
          description: 'Plan',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlanSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code',
    describeRoute({
      tags: ['plans'],
      summary: 'Update a plan',
      description:
        'This endpoint updates a specific plan with subscription and usage-based charges. It supports flexible billing cadence (in-advance or in-arrears) and allows for both recurring and metered charges.',
      operationId: 'updatePlan',
      responses: {
        '200': {
          description: 'Plan updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlanSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code',
    describeRoute({
      tags: ['plans'],
      summary: 'Delete a plan',
      description:
        'This endpoint deletes a specific plan. Note that this plan could be associated with active subscriptions.',
      operationId: 'destroyPlan',
      responses: {
        '200': {
          description: 'Plan deleted',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlanSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements',
    describeRoute({
      tags: ['entitlements'],
      summary: 'List all entitlements',
      description: 'This endpoint retrieves all entitlements for a specific plan.',
      operationId: 'findAllEntitlements',
      responses: {
        '200': {
          description: 'List of entitlements',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanEntitlementsSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/entitlements',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Create an entitlement',
      description:
        'This endpoint creates new entitlements by adding features to a plan. Note that all existing entitlements will be deleted and replaced by the ones provided. Sending an empty `entitlements` object, or omitting the key, therefore removes every entitlement of the plan. To add a new entitlement without removing the existing ones, use PATCH. The feature must exist and all privileges must be valid for the feature.',
      operationId: 'createEntitlement',
      responses: {
        '200': {
          description: 'Entitlement created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanEntitlementsSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntitlementUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/entitlements',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Partial update of an entitlement',
      description:
        "This accepts a list of entitlements to update. If the feature isn't part of the plan yet, it's added with all the privileges from the payload. If the feature is already part of the plan, the privilege and values are updated or added. All privileges must be valid for the feature. All features and privileges not part of the payload are left untouched. To remove privileges or features, use the DELETE endpoints.",
      operationId: 'updateEntitlement',
      responses: {
        '200': {
          description: 'Entitlement updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanEntitlementsSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntitlementUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements/:feature_code',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Retrieve an entitlement',
      description: 'This endpoint retrieves a specific entitlement for a plan.',
      operationId: 'findEntitlement',
      responses: {
        '200': {
          description: 'Entitlement',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanEntitlementSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Delete an entitlement',
      description:
        'This endpoint deletes an existing entitlement by removing the feature from the plan.',
      operationId: 'destroyEntitlement',
      responses: {
        '200': {
          description: 'Entitlement deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanEntitlementSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code/privileges/:privilege_code',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Remove a privilege from an entitlement',
      description:
        'This endpoint removes a specific privilege and its value from an entitlement. The privilege remains untouched on the original feature.',
      operationId: 'removeEntitlementPrivilege',
      responses: {
        '200': {
          description: 'Entitlement with privilege removed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanEntitlementSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          privilege_code: Schema.String.annotate({ jsonSchemaExamples: ['max_admins'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/metadata',
    describeRoute({
      tags: ['plans'],
      summary: 'Replace plan metadata',
      description:
        'This endpoint replaces all existing metadata on a plan with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      operationId: 'replacePlanMetadata',
      responses: {
        '200': {
          description: 'Plan metadata replaced',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanMetadataResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata',
    describeRoute({
      tags: ['plans'],
      summary: 'Delete all plan metadata',
      description: 'This endpoint removes all metadata from a plan.',
      operationId: 'deleteAllPlanMetadata',
      responses: {
        '200': {
          description: 'Plan metadata deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/metadata',
    describeRoute({
      tags: ['plans'],
      summary: 'Merge plan metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the plan.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      operationId: 'mergePlanMetadata',
      responses: {
        '200': {
          description: 'Plan metadata merged',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PlanMetadataResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata/:key',
    describeRoute({
      tags: ['plans'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a plan.',
      operationId: 'deletePlanMetadataKey',
      responses: {
        '200': {
          description: 'Metadata key deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlanMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          key: Schema.String.annotate({ jsonSchemaExamples: ['external_id'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges',
    describeRoute({
      tags: ['plans'],
      summary: 'List all charges for a plan',
      description: 'This endpoint retrieves all charges for a specific plan.',
      operationId: 'findAllPlanCharges',
      responses: {
        '200': {
          description: 'List of charges',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChargesPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges',
    describeRoute({
      tags: ['plans'],
      summary: 'Create a charge',
      description: 'This endpoint creates a new charge for a specific plan.',
      operationId: 'createPlanCharge',
      responses: {
        '200': {
          description: 'Charge created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChargeSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChargeCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code',
    describeRoute({
      tags: ['plans'],
      summary: 'Retrieve a charge',
      description: 'This endpoint retrieves a specific charge for a plan.',
      operationId: 'findPlanCharge',
      responses: {
        '200': {
          description: 'Charge',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChargeSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code',
    describeRoute({
      tags: ['plans'],
      summary: 'Update a charge',
      description:
        'This endpoint updates a specific charge for a plan.\n\nThe payload replaces the charge configuration: `charge_model` must be sent on every update, and `invoice_display_name` is cleared when it is left out.\n\nOnce the plan is attached to a subscription, only `invoice_display_name`, `properties`, `filters`, `tax_codes`, `applied_pricing_unit` and `accepts_target_wallet` are applied. The other fields are ignored.',
      operationId: 'updatePlanCharge',
      responses: {
        '200': {
          description: 'Charge updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChargeSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChargeUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code',
    describeRoute({
      tags: ['plans'],
      summary: 'Delete a charge',
      description: 'This endpoint deletes a specific charge from a plan.',
      operationId: 'destroyPlanCharge',
      responses: {
        '200': {
          description: 'Charge deleted',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChargeSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChargeDeleteInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters',
    describeRoute({
      tags: ['plans'],
      summary: 'List all filters for a charge',
      description: 'This endpoint retrieves all filters for a specific charge.',
      operationId: 'findAllPlanChargeFilters',
      responses: {
        '200': {
          description: 'List of charge filters',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChargeFiltersPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges/:charge_code/filters',
    describeRoute({
      tags: ['plans'],
      summary: 'Create a charge filter',
      description: 'This endpoint creates a new filter for a specific charge.',
      operationId: 'createPlanChargeFilter',
      responses: {
        '200': {
          description: 'Charge filter created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChargeFilterResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChargeFilterCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    describeRoute({
      tags: ['plans'],
      summary: 'Retrieve a charge filter',
      description: 'This endpoint retrieves a specific filter for a charge.',
      operationId: 'findPlanChargeFilter',
      responses: {
        '200': {
          description: 'Charge filter',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChargeFilterResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    describeRoute({
      tags: ['plans'],
      summary: 'Update a charge filter',
      description: 'This endpoint updates a specific filter for a charge.',
      operationId: 'updatePlanChargeFilter',
      responses: {
        '200': {
          description: 'Charge filter updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChargeFilterResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChargeFilterUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    describeRoute({
      tags: ['plans'],
      summary: 'Delete a charge filter',
      description: 'This endpoint deletes a specific filter from a charge.',
      operationId: 'destroyPlanChargeFilter',
      responses: {
        '200': {
          description: 'Charge filter deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChargeFilterResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChargeFilterDeleteInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges',
    describeRoute({
      tags: ['plans'],
      summary: 'List all fixed charges for a plan',
      description: 'This endpoint retrieves all fixed charges for a specific plan.',
      operationId: 'findAllPlanFixedCharges',
      responses: {
        '200': {
          description: 'List of fixed charges',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FixedChargesPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/fixed_charges',
    describeRoute({
      tags: ['plans'],
      summary: 'Create a fixed charge',
      description: 'This endpoint creates a new fixed charge for a specific plan.',
      operationId: 'createPlanFixedCharge',
      responses: {
        '200': {
          description: 'Fixed charge created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FixedChargeSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FixedChargeCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    describeRoute({
      tags: ['plans'],
      summary: 'Retrieve a fixed charge',
      description: 'This endpoint retrieves a specific fixed charge for a plan.',
      operationId: 'findPlanFixedCharge',
      responses: {
        '200': {
          description: 'Fixed charge',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FixedChargeSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    describeRoute({
      tags: ['plans'],
      summary: 'Update a fixed charge',
      description:
        'This endpoint updates a specific fixed charge for a plan.\n\nThe payload replaces the fixed charge configuration: `units` and `charge_model` must be sent on every update, and `invoice_display_name` is cleared when it is left out.\n\nOnce the plan is attached to a subscription, `code` and `charge_model` are ignored.',
      operationId: 'updatePlanFixedCharge',
      responses: {
        '200': {
          description: 'Fixed charge updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FixedChargeSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FixedChargeUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    describeRoute({
      tags: ['plans'],
      summary: 'Delete a fixed charge',
      description: 'This endpoint deletes a specific fixed charge from a plan.',
      operationId: 'destroyPlanFixedCharge',
      responses: {
        '200': {
          description: 'Fixed charge deleted',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FixedChargeSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FixedChargeDeleteInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
