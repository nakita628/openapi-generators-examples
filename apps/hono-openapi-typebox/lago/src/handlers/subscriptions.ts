import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SubscriptionsPaginatedSchema,
  EntitlementUpdateInputSchema,
  ChargesPaginatedSchema,
  ChargeSchema,
  ChargeFiltersPaginatedSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterResponseSchema,
  ChargeFilterUpdateInputSchema,
  FixedChargesPaginatedSchema,
  FixedChargeSchema,
  SubscriptionCreateInputSchema,
  SubscriptionExtendedSchema,
  SubscriptionUpdateInputSchema,
  LifetimeUsageSchema,
  LifetimeUsageInputSchema,
  AlertsSchema,
  AlertCreateInputSchema,
  AlertBatchCreateInputSchema,
  AlertSchema,
  AlertUpdateInputSchema,
  SubscriptionEntitlementsSchema,
  SubscriptionChargeOverrideSchema,
  SubscriptionFixedChargeOverrideSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'List all subscriptions',
      description: 'This endpoint retrieves all active subscriptions.',
      operationId: 'findAllSubscriptions',
      responses: {
        '200': {
          description: 'List of subscriptions',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          currency: Type.Optional(Type.String({ examples: ['EUR'] })),
          external_customer_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          external_id: Type.Optional(Type.String({ examples: ['my_sub_1234567890'] })),
          plan_code: Type.Optional(Type.String({ examples: ['premium'] })),
          overridden: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'status[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('active'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
                Type.Literal('pending'),
                Type.Literal('terminated'),
              ]),
              { examples: [['active', 'pending']] },
            ),
          ),
          'billing_entity_codes[]': Type.Optional(
            Type.Array(Type.String(), {
              examples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Assign a plan to a customer',
      description:
        'This endpoint assigns a plan to a customer, creating or modifying a subscription. Ideal for initial subscriptions or plan changes (upgrades/downgrades).',
      operationId: 'createSubscription',
      responses: {
        '200': {
          description: 'Subscription created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionExtendedSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SubscriptionCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Retrieve a subscription',
      description: 'This endpoint retrieves a specific subscription.',
      operationId: 'findSubscription',
      responses: {
        '200': {
          description: 'Subscription',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionExtendedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('pending'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Update a subscription',
      description: 'This endpoint allows you to update a subscription.',
      operationId: 'updateSubscription',
      responses: {
        '200': {
          description: 'Subscription updated',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionExtendedSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('pending')], {
              examples: ['active'],
              default: 'active',
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Terminate a subscription',
      description: 'This endpoint allows you to terminate a subscription.',
      operationId: 'destroySubscription',
      responses: {
        '200': {
          description: 'Subscription terminated',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionExtendedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.String({ examples: ['incomplete'], default: 'active' })),
          on_termination_credit_note: Type.Optional(
            Type.Union(
              [
                Type.Literal('credit'),
                Type.Literal('refund'),
                Type.Literal('offset'),
                Type.Literal('skip'),
              ],
              { examples: ['credit'] },
            ),
          ),
          on_termination_invoice: Type.Optional(
            Type.Union([Type.Literal('generate'), Type.Literal('skip')], {
              examples: ['generate'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/lifetime_usage',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Retrieve subscription lifetime usage',
      description: 'This endpoint enables the retrieval of the lifetime usage of a subscription.',
      operationId: 'getSubscriptionLifetimeUsage',
      responses: {
        '200': {
          description: 'Subscription lifetime usage',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LifetimeUsageSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/lifetime_usage',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Update a subscription lifetime usage',
      description: 'This endpoint allows you to update the lifetime usage of a subscription.',
      operationId: 'updateSubscriptionLifetimeUsage',
      responses: {
        '200': {
          description: 'Subscription lifetime usage updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LifetimeUsageSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LifetimeUsageInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'List subscription alerts',
      description: 'This endpoint enables the retrieval of all alerts for a subscription.',
      operationId: 'getSubscriptionAlerts',
      responses: {
        '200': {
          description: 'Subscription alerts',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlertsSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/alerts',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Create subscription alert(s)',
      description:
        'This endpoint allows you to create alerts for a subscription. Send a single alert object wrapped in `alert` key to create one alert, or an array of alert objects wrapped in `alerts` key to create multiple alerts atomically.',
      operationId: 'createSubscriptionAlert',
      responses: {
        '200': {
          description: 'Subscription alert(s) created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([AlertSchema, AlertsSchema]))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([AlertCreateInputSchema, AlertBatchCreateInputSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Delete all subscription alerts',
      description: 'This endpoint allows you to delete all alerts for a subscription.',
      operationId: 'deleteAllSubscriptionAlerts',
      responses: {
        '200': { description: 'All subscription alerts deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts/:code',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Retrieve a subscription alert',
      description: 'This endpoint enables the retrieval of a specific alert for a subscription.',
      operationId: 'getSubscriptionAlert',
      responses: {
        '200': {
          description: 'Subscription alert',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlertSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          code: Type.String({ examples: ['storage_threshold_alert'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/alerts/:code',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Update a subscription alert',
      description:
        'This endpoint allows you to update an existing alert for a subscription. A non-empty `thresholds` array replaces the whole set of thresholds on the alert. When `thresholds` is left out, or sent as an empty array, the thresholds already on the alert are kept. A threshold sent with a `code` it already had, and without `notify_on`, keeps the `notify_on` it had.',
      operationId: 'updateSubscriptionAlert',
      responses: {
        '200': {
          description: 'Subscription alert updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlertSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          code: Type.String({ examples: ['storage_threshold_alert'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AlertUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts/:code',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Delete a subscription alert',
      description: 'This endpoint allows you to delete an existing alert for a subscription.',
      operationId: 'deleteSubscriptionAlert',
      responses: {
        '200': {
          description: 'Subscription alert deleted',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlertSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          code: Type.String({ examples: ['storage_threshold_alert'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/entitlements',
    describeRoute({
      tags: ['entitlements'],
      summary: 'List all subscription entitlements',
      description:
        'This endpoint retrieves all entitlements for a specific subscription, including both plan entitlements and any subscription-specific overrides.',
      operationId: 'findAllSubscriptionEntitlements',
      responses: {
        '200': {
          description: 'List of subscription entitlements',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionEntitlementsSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:external_id/entitlements',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Update subscription entitlements',
      description:
        "This accepts a list of entitlements to update. If the feature isn't part of the subscription yet, it's added with all the privileges from the payload. If the feature is already part of the subscription (via plan or via override), the privilege and values are updated or added. All privileges must be valid for the feature. All features and privileges not part of the payload are left untouched. To remove privileges or features, use the DELETE endpoints.",
      operationId: 'updateSubscriptionEntitlements',
      responses: {
        '200': {
          description: 'Subscription entitlements updated',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionEntitlementsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntitlementUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Remove an entitlement from a subscription',
      description:
        'This endpoint removes a specific feature entitlement from a subscription. The plan keeps the feature and other subscriptions are not affected, but this subscription stops getting it. It returns the full list of entitlements remaining on the subscription.',
      operationId: 'destroySubscriptionEntitlement',
      responses: {
        '200': {
          description: 'Remaining subscription entitlements',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionEntitlementsSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          feature_code: Type.String({ examples: ['seats'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code/privileges/:privilege_code',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Remove a privilege from a subscription entitlement override',
      description:
        'This endpoint removes a specific privilege from a subscription entitlement. The plan keeps the privilege and other subscriptions are not affected, but this subscription stops getting it. It returns the full list of entitlements remaining on the subscription.',
      operationId: 'destroySubscriptionEntitlementPrivilege',
      responses: {
        '200': {
          description: 'Remaining subscription entitlements',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionEntitlementsSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          feature_code: Type.String({ examples: ['seats'] }),
          privilege_code: Type.String({ examples: ['max_admins'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'List all fixed charges for a subscription',
      description:
        'This endpoint retrieves all effective fixed charges for a specific subscription.\nThe `units` of each fixed charge reflect any per-subscription unit override applied to the subscription; when no override exists, the plan-level units are returned.',
      operationId: 'findAllSubscriptionFixedCharges',
      responses: {
        '200': {
          description: 'List of fixed charges',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FixedChargesPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ external_id: Type.String({ examples: ['sub_1234567890'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'List all charges for a subscription',
      description:
        'This endpoint retrieves all effective charges for a specific subscription.\nIf the subscription has plan overrides with charge overrides, the overridden charges are returned.',
      operationId: 'findAllSubscriptionCharges',
      responses: {
        '200': {
          description: 'List of charges',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChargesPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ external_id: Type.String({ examples: ['sub_1234567890'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Retrieve a charge for a subscription',
      description:
        'This endpoint retrieves a specific effective charge for a subscription.\nIf the subscription has a plan override with a charge override, the overridden charge is returned.',
      operationId: 'findSubscriptionCharge',
      responses: {
        '200': {
          description: 'Charge',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChargeSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          charge_code: Type.String({ examples: ['api_requests_charge'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Override a charge for a subscription',
      description:
        'This endpoint creates or updates a charge override for a specific subscription.\nIf the subscription does not have a plan override yet, one will be created automatically.\nThe charge override allows customizing specific charge properties (invoice_display_name, min_amount_cents, properties, filters, taxes, applied_pricing_unit) without affecting the original plan charge.\nThis is a premium feature.',
      operationId: 'overrideSubscriptionCharge',
      responses: {
        '200': {
          description: 'Charge override created or updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChargeSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          charge_code: Type.String({ examples: ['api_requests_charge'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionChargeOverrideSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'List all filters for a charge',
      description: 'This endpoint retrieves all filters for a specific charge on a subscription.',
      operationId: 'findAllSubscriptionChargeFilters',
      responses: {
        '200': {
          description: 'List of charge filters',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChargeFiltersPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          charge_code: Type.String({ examples: ['api_requests_charge'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Create a charge filter',
      description:
        'This endpoint creates a new filter for a specific charge on a subscription.\nThis is a premium feature.',
      operationId: 'createSubscriptionChargeFilter',
      responses: {
        '200': {
          description: 'Charge filter created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChargeFilterResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          charge_code: Type.String({ examples: ['api_requests_charge'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChargeFilterCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Retrieve a charge filter',
      description: 'This endpoint retrieves a specific filter for a charge on a subscription.',
      operationId: 'findSubscriptionChargeFilter',
      responses: {
        '200': {
          description: 'Charge filter',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChargeFilterResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          charge_code: Type.String({ examples: ['api_requests_charge'] }),
          filter_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Update a charge filter',
      description:
        'This endpoint updates a specific filter for a charge on a subscription.\nThis is a premium feature.',
      operationId: 'updateSubscriptionChargeFilter',
      responses: {
        '200': {
          description: 'Charge filter updated',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChargeFilterResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          charge_code: Type.String({ examples: ['api_requests_charge'] }),
          filter_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChargeFilterUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Delete a charge filter',
      description:
        'This endpoint deletes a specific filter from a charge on a subscription.\nThis is a premium feature.',
      operationId: 'destroySubscriptionChargeFilter',
      responses: {
        '200': {
          description: 'Charge filter deleted',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChargeFilterResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          charge_code: Type.String({ examples: ['api_requests_charge'] }),
          filter_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Retrieve a fixed charge for a subscription',
      description:
        'This endpoint retrieves a specific effective fixed charge for a subscription.\nThe `units` reflect any per-subscription unit override applied to the subscription; when no override exists, the plan-level units are returned.',
      operationId: 'findSubscriptionFixedCharge',
      responses: {
        '200': {
          description: 'Fixed Charge',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FixedChargeSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          fixed_charge_code: Type.String({ examples: ['setup_fee_charge'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    describeRoute({
      tags: ['subscriptions'],
      summary: 'Override a fixed charge for a subscription',
      description:
        'This endpoint creates or updates a fixed charge override for a subscription, without affecting the original plan fixed charge.\nWhen the body contains only `units` (and optionally `apply_units_immediately`), the change is recorded as a per-subscription unit override. When the body also sets `invoice_display_name`, `properties`, or `tax_codes`, it is applied as a full plan override for the subscription instead.\nWith `apply_units_immediately: true` on a pay-in-advance fixed charge the change is billed mid-period; otherwise it takes effect at the next billing period.\nThis is a premium feature.',
      operationId: 'overrideSubscriptionFixedCharge',
      responses: {
        '200': {
          description: 'Fixed charge override created or updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FixedChargeSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.String({ examples: ['sub_1234567890'] }),
          fixed_charge_code: Type.String({ examples: ['setup_fee_charge'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('active'),
                Type.Literal('terminated'),
                Type.Literal('canceled'),
                Type.Literal('incomplete'),
              ],
              { examples: ['active'], default: 'active' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionFixedChargeOverrideSchema)),
    (c) => { throw new Error('Not implemented') },
  )
