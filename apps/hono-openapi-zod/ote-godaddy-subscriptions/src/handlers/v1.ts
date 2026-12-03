import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        productGroupKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includes: z.union([z.literal('addons'), z.literal('relations')]).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(25)
          .exactOptional(),
        sort: z.enum(['expiresAt', '-expiresAt']).default('-expiresAt').exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-shopper-id': z.string().exactOptional(),
        'x-market-id': z.string().default('en-US').exactOptional(),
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
            'application/javascript': { schema: resolver(z.array(ProductGroupSchema)) },
            'application/json': { schema: resolver(z.array(ProductGroupSchema)) },
            'application/xml': { schema: resolver(z.array(ProductGroupSchema)) },
            'text/javascript': { schema: resolver(z.array(ProductGroupSchema)) },
            'text/xml': { schema: resolver(z.array(ProductGroupSchema)) },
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
      z.object({
        'x-shopper-id': z.string().exactOptional(),
        'x-market-id': z.string().default('en-US').exactOptional(),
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
    validator('param', z.object({ subscriptionId: z.string() })),
    validator(
      'header',
      z.object({
        'x-shopper-id': z.string().exactOptional(),
        'x-market-id': z.string().default('en-US').exactOptional(),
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
    validator('param', z.object({ subscriptionId: z.string() })),
    validator('header', z.object({ 'x-shopper-id': z.string().exactOptional() })),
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
    validator('param', z.object({ subscriptionId: z.string() })),
    validator('json', SubscriptionUpdateSchema),
    validator(
      'form',
      z.object({
        paymentProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Unique identifier of the payment profile you want to be used for automatic renewal',
          })
          .exactOptional(),
        renewAuto: z
          .stringbool()
          .meta({ description: 'Whether or not you want the Subscription renew automatically' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
