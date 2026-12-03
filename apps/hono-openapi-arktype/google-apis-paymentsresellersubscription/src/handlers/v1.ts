import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema,
  GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema,
  GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema,
  GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
  GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema,
  GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    describeRoute({
      description:
        'Used by partners to get a subscription by id. It should be called directly by the partner using service accounts.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:cancel',
    describeRoute({
      description:
        'Used by partners to cancel a subscription service either immediately or by the end of the current billing cycle for their customers. It should be called directly by the partner using service accounts.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.cancel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:entitle',
    describeRoute({
      description:
        'Used by partners to entitle a previously provisioned subscription to the current end user. The end user identity is inferred from the authorized credential of the request. This API must be authorized by the end user using OAuth.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.entitle',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:extend',
    describeRoute({
      description:
        '[Deprecated] New partners should be on auto-extend by default. Used by partners to extend a subscription service for their customers on an ongoing basis for the subscription to remain active and renewable. It should be called directly by the partner using service accounts.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.extend',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:undoCancel',
    describeRoute({
      description:
        'Used by partners to revoke the pending cancellation of a subscription, which is currently in `STATE_CANCEL_AT_END_OF_CYCLE` state. If the subscription is already cancelled, the request will fail. It should be called directly by the partner using service accounts.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.undoCancel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/products',
    describeRoute({
      description:
        'To retrieve the products that can be resold by the partner. It should be autenticated with a service account.',
      operationId: 'paymentsresellersubscription.partners.products.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/promotions',
    describeRoute({
      description:
        'To retrieve the promotions, such as free trial, that can be used by the partner. It should be autenticated with a service account.',
      operationId: 'paymentsresellersubscription.partners.promotions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/promotions:findEligible',
    describeRoute({
      description:
        'To find eligible promotions for the current user. The API requires user authorization via OAuth. The user is inferred from the authenticated OAuth credential.',
      operationId: 'paymentsresellersubscription.partners.promotions.findEligible',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/subscriptions',
    describeRoute({
      description:
        'Used by partners to create a subscription for their customers. The created subscription is associated with the end user inferred from the end user credentials. This API must be authorized by the end user using OAuth.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'subscriptionId?': 'string',
      }),
    ),
    validator('json', GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/subscriptions:provision',
    describeRoute({
      description:
        'Used by partners to provision a subscription for their customers. This creates a subscription without associating it with the end user account. EntitleSubscription must be called separately using OAuth in order for the end user account to be associated with the subscription. It should be called directly by the partner using service accounts.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.provision',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['partners'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'subscriptionId?': 'string',
      }),
    ),
    validator('json', GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
