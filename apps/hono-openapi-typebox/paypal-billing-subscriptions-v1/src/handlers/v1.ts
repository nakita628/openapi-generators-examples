import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _422Schema,
  Error400Schema,
  Error401Schema,
  Error403Schema,
  Error404Schema,
  Error422Schema,
  Error500Schema,
  PatchRequestSchema,
  PlanSchema,
  PlanCollectionSchema,
  PlanRequestPOSTSchema,
  PlansActivate422Schema,
  PlansCreate400Schema,
  PlansDeactivate422Schema,
  PlansPatch400Schema,
  PlansPatch422Schema,
  PlansUpdatePricingSchemes400Schema,
  PlansUpdatePricingSchemes422Schema,
  SubscriptionSchema,
  SubscriptionActivateRequestSchema,
  SubscriptionCancelRequestSchema,
  SubscriptionCaptureRequestSchema,
  SubscriptionRequestPostSchema,
  SubscriptionReviseRequestSchema,
  SubscriptionReviseResponseSchema,
  SubscriptionSuspendRequestSchema,
  SubscriptionsActivate400Schema,
  SubscriptionsActivate422Schema,
  SubscriptionsCancel400Schema,
  SubscriptionsCancel422Schema,
  SubscriptionsCapture400Schema,
  SubscriptionsCapture422Schema,
  SubscriptionsCreate400Schema,
  SubscriptionsCreate422Schema,
  SubscriptionsPatch400Schema,
  SubscriptionsPatch422Schema,
  SubscriptionsRevise400Schema,
  SubscriptionsRevise404Schema,
  SubscriptionsRevise422Schema,
  SubscriptionsSuspend400Schema,
  SubscriptionsSuspend422Schema,
  SubscriptionsTransactions400Schema,
  TransactionSchema,
  TransactionsListSchema,
  UpdatePricingSchemesListRequestSchema,
  DefaultResponse,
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

export const v1Handler = new Hono()
  .get(
    '/v1/billing/plans',
    describeRoute({
      summary: 'List plans',
      description: 'Lists billing plans.',
      operationId: 'plans.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists billing plans.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlanCollectionSchema)) },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error400Schema, _400Schema]))),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['plans'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          product_id: Type.Optional(Type.String({ minLength: 6, maxLength: 50 })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 20,
                () => 'must be <= 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100000,
                () => 'must be <= 100000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total_required: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ prefer: Type.Optional(Type.String({ default: 'return=minimal' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans',
    describeRoute({
      summary: 'Create plan',
      description:
        'Creates a plan that defines pricing and billing cycle details for subscriptions.',
      operationId: 'plans.create',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows billing plan details.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlanSchema)),
              examples: {
                plan: {
                  value: {
                    id: 'P-5ML4271244454362WXNWU5NQ',
                    product_id: 'PROD-XXCD1234QWER65782',
                    name: 'Video Streaming Service Plan',
                    description: 'Video Streaming Service basic plan',
                    status: 'ACTIVE',
                    billing_cycles: [
                      {
                        frequency: { interval_unit: 'MONTH', interval_count: 1 },
                        tenure_type: 'TRIAL',
                        sequence: 1,
                        total_cycles: 2,
                        pricing_scheme: {
                          fixed_price: { value: '3', currency_code: 'USD' },
                          version: 1,
                          create_time: '2020-05-27T12:13:51Z',
                          update_time: '2020-05-27T12:13:51Z',
                        },
                      },
                      {
                        frequency: { interval_unit: 'MONTH', interval_count: 1 },
                        tenure_type: 'TRIAL',
                        sequence: 2,
                        total_cycles: 3,
                        pricing_scheme: {
                          fixed_price: { currency_code: 'USD', value: '6' },
                          version: 1,
                          create_time: '2020-05-27T12:13:51Z',
                          update_time: '2020-05-27T12:13:51Z',
                        },
                      },
                      {
                        frequency: { interval_unit: 'MONTH', interval_count: 1 },
                        tenure_type: 'REGULAR',
                        sequence: 3,
                        total_cycles: 12,
                        pricing_scheme: {
                          fixed_price: { currency_code: 'USD', value: '10' },
                          version: 1,
                          create_time: '2020-05-27T12:13:51Z',
                          update_time: '2020-05-27T12:13:51Z',
                        },
                      },
                    ],
                    payment_preferences: {
                      auto_bill_outstanding: true,
                      setup_fee: { value: '10', currency_code: 'USD' },
                      setup_fee_failure_action: 'CONTINUE',
                      payment_failure_threshold: 3,
                    },
                    taxes: { percentage: '10', inclusive: false },
                    create_time: '2020-05-27T12:13:51Z',
                    update_time: '2020-05-27T12:13:51Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v1/billing/plans/P-5ML4271244454362WXNWU5NQ',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/plans/P-5ML4271244454362WXNWU5NQ',
                        rel: 'edit',
                        method: 'PATCH',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/plans/P-5ML4271244454362WXNWU5NQ/deactivate',
                        rel: 'deactivate',
                        method: 'POST',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/plans/P-5ML4271244454362WXNWU5NQ/update-pricing-schemes',
                        rel: 'edit',
                        method: 'POST',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code and a JSON response body that shows billing plan details.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, PlansCreate400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error422Schema, _422Schema]))),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['plans'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          prefer: Type.Optional(Type.String({ default: 'return=minimal' })),
          'paypal-request-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanRequestPOSTSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/plans/:id',
    describeRoute({
      summary: 'Show plan details',
      description: 'Shows details for a plan, by ID.',
      operationId: 'plans.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows plan details.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['plans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/billing/plans/:id',
    describeRoute({
      summary: 'Update plan',
      description:
        'Updates a plan with the `CREATED` or `ACTIVE` status. For an `INACTIVE` plan, you can make only status updates.<br/>You can patch these attributes and objects:<table><thead><tr><th>Attribute or object</th><th>Operations</th></tr></thead><tbody><tr><td><code>description</code></td><td>replace</td></tr><tr><td><code>payment_preferences.auto_bill_outstanding</code></td><td>replace</td></tr><tr><td><code>taxes.percentage</code></td><td>replace</td></tr><tr><td><code>payment_preferences.payment_failure_threshold</code></td><td>replace</td></tr><tr><td><code>payment_preferences.setup_fee</code></td><td>replace</td></tr><tr><td><code>payment_preferences.setup_fee_failure_action</code></td><td>replace</td></tr><tr><td><code>name</code></td><td>replace</td></tr></tbody></table>',
      operationId: 'plans.patch',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, PlansPatch400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, PlansPatch422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['plans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/activate',
    describeRoute({
      summary: 'Activate plan',
      description: 'Activates a plan, by ID.',
      operationId: 'plans.activate',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, PlansActivate422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['plans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/deactivate',
    describeRoute({
      summary: 'Deactivate plan',
      description: 'Deactivates a plan, by ID.',
      operationId: 'plans.deactivate',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, PlansDeactivate422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['plans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/update-pricing-schemes',
    describeRoute({
      summary: 'Update pricing',
      description:
        'Updates pricing for a plan. For example, you can update a regular billing cycle from $5 per month to $7 per month.',
      operationId: 'plans.update-pricing-schemes',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error400Schema, PlansUpdatePricingSchemes400Schema]),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error422Schema, PlansUpdatePricingSchemes422Schema]),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['plans'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdatePricingSchemesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions',
    describeRoute({
      summary: 'Create subscription',
      description: 'Creates a subscription.',
      operationId: 'subscriptions.create',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionSchema)),
              examples: {
                subscription: {
                  value: {
                    id: 'I-BW452GLLEP1G',
                    status: 'APPROVAL_PENDING',
                    status_update_time: '2018-12-10T21:20:49Z',
                    plan_id: 'P-5ML4271244454362WXNWU5NQ',
                    plan_overridden: false,
                    start_time: '2018-11-01T00:00:00Z',
                    quantity: '20',
                    shipping_amount: { currency_code: 'USD', value: '10.00' },
                    subscriber: {
                      name: { given_name: 'John', surname: 'Doe' },
                      email_address: 'customer@example.com',
                      payer_id: '2J6QB8YJQSJRJ',
                      shipping_address: {
                        name: { full_name: 'John Doe' },
                        address: {
                          address_line_1: '2211 N First Street',
                          address_line_2: 'Building 17',
                          admin_area_2: 'San Jose',
                          admin_area_1: 'CA',
                          postal_code: '95131',
                          country_code: 'US',
                        },
                      },
                    },
                    create_time: '2018-12-10T21:20:49Z',
                    links: [
                      {
                        href: 'https://www.paypal.com/webapps/billing/subscriptions?ba_token=BA-2M539689T3856352J',
                        rel: 'approve',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G',
                        rel: 'edit',
                        method: 'PATCH',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code and a JSON response body that shows subscription details.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionSchema)),
              examples: {
                subscription: {
                  value: {
                    id: 'I-BW452GLLEP1G',
                    status: 'APPROVAL_PENDING',
                    status_update_time: '2018-12-10T21:20:49Z',
                    plan_id: 'P-5ML4271244454362WXNWU5NQ',
                    plan_overridden: false,
                    start_time: '2018-11-01T00:00:00Z',
                    quantity: '20',
                    shipping_amount: { currency_code: 'USD', value: '10.00' },
                    subscriber: {
                      name: { given_name: 'John', surname: 'Doe' },
                      email_address: 'customer@example.com',
                      payer_id: '2J6QB8YJQSJRJ',
                      shipping_address: {
                        name: { full_name: 'John Doe' },
                        address: {
                          address_line_1: '2211 N First Street',
                          address_line_2: 'Building 17',
                          admin_area_2: 'San Jose',
                          admin_area_1: 'CA',
                          postal_code: '95131',
                          country_code: 'US',
                        },
                      },
                    },
                    create_time: '2018-12-10T21:20:49Z',
                    links: [
                      {
                        href: 'https://www.paypal.com/webapps/billing/subscriptions?ba_token=BA-2M539689T3856352J',
                        rel: 'approve',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G',
                        rel: 'edit',
                        method: 'PATCH',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, SubscriptionsCreate400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, SubscriptionsCreate422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          prefer: Type.Optional(Type.String({ default: 'return=minimal' })),
          'paypal-request-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionRequestPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id',
    describeRoute({
      summary: 'Show subscription details',
      description: 'Shows details for a subscription, by ID.',
      operationId: 'subscriptions.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ fields: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/billing/subscriptions/:id',
    describeRoute({
      summary: 'Update subscription',
      description:
        'Updates a subscription which could be in <code>ACTIVE</code> or <code>SUSPENDED</code> status. You can override plan level default attributes by providing customised values for plan path in the patch request.<br /> <ul> <li>You cannot update attributes that have already completed (Example - trial cycles can’t be updated if completed).</li> <li>Once overridden, changes to plan resource will not impact subscription.</li> <li>Any price update will not impact billing cycles within next 10 days (Applicable only for subscriptions funded by PayPal account).</li> </ul> Following are the fields eligible for patch.<table><thead><tr><th>Attribute or object</th><th>Operations</th></tr></thead><tbody><tr><td><code>billing_info.outstanding_balance</code></td><td>replace</td></tr><tr><td><code>custom_id</code></td><td>add,replace</td></tr><tr><td><code>plan.billing_cycles[@sequence==n].<br/>pricing_scheme.fixed_price</code></td><td>add,replace</td></tr><tr><td><code>plan.billing_cycles[@sequence==n].<br/>pricing_scheme.tiers</code></td><td>replace</td></tr><tr><td><code>plan.billing_cycles[@sequence==n].<br/>total_cycles</code></td><td>replace</td></tr><tr><td><code>plan.payment_preferences.<br/>auto_bill_outstanding</code></td><td>replace</td></tr><tr><td><code>plan.payment_preferences.<br/>payment_failure_threshold</code></td><td>replace</td></tr><tr><td><code>plan.taxes.inclusive</code></td><td>add,replace</td></tr><tr><td><code>plan.taxes.percentage</code></td><td>add,replace</td></tr><tr><td><code>shipping_amount</code></td><td>add,replace</td></tr><tr><td><code>start_time</code></td><td>replace</td></tr><tr><td><code>subscriber.shipping_address</code></td><td>add,replace</td></tr><tr><td><code>subscriber.payment_source (for subscriptions funded<br/>by card payments)</code></td><td>replace</td></tr></tbody></table>',
      operationId: 'subscriptions.patch',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, SubscriptionsPatch400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, SubscriptionsPatch422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/revise',
    describeRoute({
      summary: 'Revise plan or quantity of subscription',
      description:
        "Updates the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount`, `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
      operationId: 'subscriptions.revise',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionReviseResponseSchema)),
              examples: {
                subscription_revise_response: {
                  value: {
                    plan_id: 'P-5ML4271244454362WXNWU5NQ',
                    plan_overridden: false,
                    shipping_amount: { currency_code: 'USD', value: '10.00' },
                    shipping_address: {
                      name: { full_name: 'John Doe' },
                      address: {
                        address_line_1: '2211 N First Street',
                        address_line_2: 'Building 17',
                        admin_area_2: 'San Jose',
                        admin_area_1: 'CA',
                        postal_code: '95131',
                        country_code: 'US',
                      },
                    },
                    links: [
                      {
                        href: 'https://www.paypal.com/webapps/billing/subscriptions/update?ba_token=BA-2M539689T3856352J',
                        rel: 'approve',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G',
                        rel: 'edit',
                        method: 'PATCH',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G/cancel',
                        rel: 'cancel',
                        method: 'POST',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G/suspend',
                        rel: 'suspend',
                        method: 'POST',
                      },
                      {
                        href: 'https://api-m.paypal.com/v1/billing/subscriptions/I-BW452GLLEP1G/capture',
                        rel: 'capture',
                        method: 'POST',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, SubscriptionsRevise400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error404Schema, SubscriptionsRevise404Schema])),
              ),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, SubscriptionsRevise422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(SubscriptionReviseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/suspend',
    describeRoute({
      summary: 'Suspend subscription',
      description: 'Suspends the subscription.',
      operationId: 'subscriptions.suspend',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, SubscriptionsSuspend400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, SubscriptionsSuspend422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(SubscriptionSuspendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/cancel',
    describeRoute({
      summary: 'Cancel subscription',
      description: 'Cancels the subscription.',
      operationId: 'subscriptions.cancel',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, SubscriptionsCancel400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, SubscriptionsCancel422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(SubscriptionCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/activate',
    describeRoute({
      summary: 'Activate subscription',
      description: 'Activates the subscription.',
      operationId: 'subscriptions.activate',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error400Schema, SubscriptionsActivate400Schema]),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error422Schema, SubscriptionsActivate422Schema]),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(SubscriptionActivateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/capture',
    describeRoute({
      summary: 'Capture authorized payment on subscription',
      description: 'Captures an authorized payment from the subscriber on the subscription.',
      operationId: 'subscriptions.capture',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
        },
        '202': { description: 'Request Accepted.' },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, SubscriptionsCapture400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, SubscriptionsCapture422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'paypal-request-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SubscriptionCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id/transactions',
    describeRoute({
      summary: 'List transactions for subscription',
      description: 'Lists transactions for a subscription.',
      operationId: 'subscriptions.transactions',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionsListSchema)) },
          },
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([Error400Schema, SubscriptionsTransactions400Schema]),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['subscriptions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_time: Type.String({
            pattern:
              '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
            minLength: 20,
            maxLength: 64,
          }),
          end_time: Type.String({
            pattern:
              '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
            minLength: 20,
            maxLength: 64,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
