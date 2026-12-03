import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  ErrorLimitSchema,
  ProductGroupSchema,
  SubscriptionSchema,
  SubscriptionListSchema,
  SubscriptionUpdateSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/subscriptions',
    describeRoute({
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(SubscriptionListSchema) },
            'application/json': { schema: resolver(SubscriptionListSchema) },
            'application/xml': { schema: resolver(SubscriptionListSchema) },
            'text/javascript': { schema: resolver(SubscriptionListSchema) },
            'text/xml': { schema: resolver(SubscriptionListSchema) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Invalid query parameter (custom message returned for each parameter)',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(ErrorLimitSchema) },
            'application/json': { schema: resolver(ErrorLimitSchema) },
            'application/xml': { schema: resolver(ErrorLimitSchema) },
            'text/javascript': { schema: resolver(ErrorLimitSchema) },
            'text/xml': { schema: resolver(ErrorLimitSchema) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of Subscriptions for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'query',
      v.object({
        productGroupKeys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includes: v.optional(v.union([v.literal('addons'), v.literal('relations')])),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(v.picklist(['expiresAt', '-expiresAt']), '-expiresAt'),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-shopper-id': v.optional(v.string()),
        'x-market-id': v.optional(v.string(), 'en-US'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/productGroups',
    describeRoute({
      operationId: 'productGroups',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(v.array(ProductGroupSchema)) },
            'application/json': { schema: resolver(v.array(ProductGroupSchema)) },
            'application/xml': { schema: resolver(v.array(ProductGroupSchema)) },
            'text/javascript': { schema: resolver(v.array(ProductGroupSchema)) },
            'text/xml': { schema: resolver(v.array(ProductGroupSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(ErrorLimitSchema) },
            'application/json': { schema: resolver(ErrorLimitSchema) },
            'application/xml': { schema: resolver(ErrorLimitSchema) },
            'text/javascript': { schema: resolver(ErrorLimitSchema) },
            'text/xml': { schema: resolver(ErrorLimitSchema) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of ProductGroups for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'header',
      v.object({
        'x-shopper-id': v.optional(v.string()),
        'x-market-id': v.optional(v.string(), 'en-US'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(SubscriptionSchema) },
            'application/json': { schema: resolver(SubscriptionSchema) },
            'application/xml': { schema: resolver(SubscriptionSchema) },
            'text/javascript': { schema: resolver(SubscriptionSchema) },
            'text/xml': { schema: resolver(SubscriptionSchema) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Invalid Subscription Id',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(ErrorLimitSchema) },
            'application/json': { schema: resolver(ErrorLimitSchema) },
            'application/xml': { schema: resolver(ErrorLimitSchema) },
            'text/javascript': { schema: resolver(ErrorLimitSchema) },
            'text/xml': { schema: resolver(ErrorLimitSchema) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Retrieve details for the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', v.object({ subscriptionId: v.string() })),
    validator(
      'header',
      v.object({
        'x-shopper-id': v.optional(v.string()),
        'x-market-id': v.optional(v.string(), 'en-US'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'cancel',
      responses: {
        '204': { description: 'Request was successful' },
        '400': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description:
            'Failed to determine if the domain is protected (invalid domain ID)<br>Invalid Subscription Id<br>The Office 365 Subscription cannot be cancelled (shopper is migrating)<br>The Subscription cannot be cancelled<br>The Subscription cannot be cancelled (PFID is disabled for cancellation)<br>The Subscription cannot be cancelled (domain is protected)<br>The domain alert Subscription cannot be cancelled',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(ErrorLimitSchema) },
            'application/json': { schema: resolver(ErrorLimitSchema) },
            'application/xml': { schema: resolver(ErrorLimitSchema) },
            'text/javascript': { schema: resolver(ErrorLimitSchema) },
            'text/xml': { schema: resolver(ErrorLimitSchema) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description:
            'Failed to determine if the Office 365 account is migrating<br>Failed to determine if the domain alert is cancellable<br>Failed to determine if the domain is protected<br>Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Cancel the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', v.object({ subscriptionId: v.string() })),
    validator('header', v.partial(v.object({ 'x-shopper-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/:subscriptionId',
    describeRoute({
      description:
        'Only Subscription properties that can be changed without immediate financial impact can be modified via PATCH, whereas some properties can be changed by purchasing a renewal<br/><strong>This endpoint only supports JWT authentication</strong>',
      operationId: 'update',
      responses: {
        '204': { description: 'Request was successful' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description:
            'Authenticated user is not allowed access <br> This method only supports JWT authentication',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Subscription not found <br> Payment profile not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update details for the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', v.object({ subscriptionId: v.string() })),
    validator('json', SubscriptionUpdateSchema),
    validator(
      'form',
      v.partial(
        v.object({
          paymentProfileId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Unique identifier of the payment profile you want to be used for automatic renewal',
            ),
          ),
          renewAuto: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether or not you want the Subscription renew automatically'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
