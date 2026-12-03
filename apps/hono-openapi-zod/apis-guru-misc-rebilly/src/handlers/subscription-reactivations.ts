import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceIdSchema,
  SubscriptionReactivationSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const subscriptionReactivationsHandler = new Hono()
  .get(
    '/subscription-reactivations',
    describeRoute({
      description: 'Retrieve a list of reactivations for all subscriptions.',
      operationId: 'GetSubscriptionReactivationCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SubscriptionReactivationSchema)) },
          },
          description: 'A list of reactivations was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of reactivations',
      tags: ['Orders'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription-reactivations',
    describeRoute({
      description: 'Reactivate a subscription.',
      operationId: 'PostSubscriptionReactivation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionReactivationSchema) } },
          description:
            'Reactivation was created, the order is active and won\'t be. deactivated.\nIf there was a cancellation with status "confirmed", it is revoked.\n',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Reactivate an order',
      tags: ['Orders'],
    }),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', SubscriptionReactivationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription-reactivations/:id',
    describeRoute({
      description: 'Retrieve an order reactivation with specified identifier string.',
      operationId: 'GetSubscriptionReactivation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionReactivationSchema) } },
          description: 'Reactivation was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an order reactivation',
      tags: ['Orders'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
