import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceIdSchema,
  SubscriptionCancellationSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const subscriptionCancellationsHandler = new Hono()
  .get(
    '/subscription-cancellations',
    describeRoute({
      description: 'Retrieve a list of cancellations for all subscriptions.',
      operationId: 'GetSubscriptionCancellationCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(SubscriptionCancellationSchema)) },
          },
          description: 'A list of cancellations was retrieved successfully.',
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
      summary: 'Retrieve a list of cancellations',
      tags: ['Orders'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription-cancellations',
    describeRoute({
      description: 'Cancel an order or preview the cancellation parameters before that.',
      operationId: 'PostSubscriptionCancellation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionCancellationSchema) } },
          description: 'Cancellation was created, the order is or will be deactivated.',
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
      summary: 'Cancel an order',
      tags: ['Orders'],
    }),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', SubscriptionCancellationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription-cancellations/:id',
    describeRoute({
      description: 'Retrieve an order сancellation with specified identifier string.',
      operationId: 'GetSubscriptionCancellation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionCancellationSchema) } },
          description: 'Cancellation was retrieved successfully.',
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
      summary: 'Retrieve an order сancellation',
      tags: ['Orders'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscription-cancellations/:id',
    describeRoute({
      description: 'Cancel a subscription.',
      operationId: 'PutSubscriptionCancellation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionCancellationSchema) } },
          description: 'Cancellation was updated, the order is or will be deactivated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionCancellationSchema) } },
          description: 'Cancellation was created, the order is or will be deactivated.',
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
      summary: 'Cancel an order',
      tags: ['Orders'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', SubscriptionCancellationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscription-cancellations/:id',
    describeRoute({
      description: "Delete an order's cancellation. Only draft can be deleted.",
      operationId: 'DeleteSubscriptionCancellation',
      responses: {
        '204': {
          description: 'Cancellaton was deleted.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Delete a cancellation',
      tags: ['Orders'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
