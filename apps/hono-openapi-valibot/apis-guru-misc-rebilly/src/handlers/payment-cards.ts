import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  PaymentCardSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardCreateTokenSchema,
  PaymentCardUpdatePlainSchema,
  ResourceIdSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const paymentCardsHandler = new Hono()
  .get(
    '/payment-cards',
    describeRoute({
      description: 'Retrieve a list of Payments Cards.\n',
      operationId: 'GetPaymentCardCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PaymentCardSchema)) } },
          description: 'A list of Payment Card was retrieved successfully.',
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
      summary: 'Retrieve a list of Payment Cards',
      tags: ['Payment Cards'],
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
          q: v.string(),
          expand: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-cards',
    describeRoute({
      description: 'Create a Payment Card.\n',
      operationId: 'PostPaymentCard',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentCardSchema) } },
          description: 'Payment Card was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(PaymentCardSchema) } },
          description: 'Payment Card was created.',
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
      summary: 'Create a Payment Card',
      tags: ['Payment Cards'],
    }),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', v.union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment-cards/:id',
    describeRoute({
      description: 'Retrieve a Payment Card with specified identifier string.\n',
      operationId: 'GetPaymentCard',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentCardSchema) } },
          description: 'Payment card was retrieved successfully.',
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
      summary: 'Retrieve a Payment Card',
      tags: ['Payment Cards'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment-cards/:id',
    describeRoute({
      operationId: 'PutPaymentCard',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentCardSchema) } },
          description: 'Payment card was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(PaymentCardSchema) } },
          description: 'Payment card was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Payment card already exists and cannot be updated.',
        },
        '422': ValidationErrorResponse,
      },
      summary: 'Create a payment card with predefined ID',
      tags: ['Payment Cards'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', v.union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/payment-cards/:id',
    describeRoute({
      description: "Update any of the payment card's values except for the pan.\n",
      operationId: 'PatchPaymentCard',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentCardSchema) } },
          description: 'Payment card was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: "Update a payment card's values",
      tags: ['Payment Cards'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', PaymentCardUpdatePlainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-cards/:id/deactivation',
    describeRoute({
      description: 'Deactivate a Payment Card.\n',
      operationId: 'PostPaymentCardDeactivation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PaymentCardSchema) } },
          description: 'Payment Card was deactivated.',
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
      summary: 'Deactivate a Payment Card',
      tags: ['Payment Cards'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
