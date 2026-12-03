import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  PayPalAccountSchema,
  ResourceIdSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const paypalAccountsHandler = new Hono()
  .get(
    '/paypal-accounts',
    describeRoute({
      description: 'Retrieve a list of PayPal Accounts.\n',
      operationId: 'GetPayPalAccountCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PayPalAccountSchema)) } },
          description: 'A list of PayPal Accounts was retrieved successfully.',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of PayPal accounts',
      tags: ['PayPal Accounts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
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
          q: v.string(),
          expand: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paypal-accounts',
    describeRoute({
      description: 'Create a PayPal Account.\n',
      operationId: 'PostPayPalAccount',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PayPalAccountSchema) } },
          description: 'PayPal Account was created.',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a PayPal Account',
      tags: ['PayPal Accounts'],
    }),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', PayPalAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paypal-accounts/:id',
    describeRoute({
      description: 'Retrieve a PayPal Account with specified identifier string.\n',
      operationId: 'GetPayPalAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayPalAccountSchema) } },
          description: 'PayPal Account was retrieved successfully.',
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
      summary: 'Retrieve a PayPal Account',
      tags: ['PayPal Accounts'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/paypal-accounts/:id',
    describeRoute({
      operationId: 'PutPayPalAccount',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PayPalAccountSchema) } },
          description: 'PayPal Account was created.',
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
          description: 'PayPal Account exist and cannot be updated.',
        },
        '422': ValidationErrorResponse,
      },
      summary: 'Create a PayPal account with predefined ID',
      tags: ['PayPal Accounts'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', PayPalAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paypal-accounts/:id/deactivation',
    describeRoute({
      description: 'Deactivate a PayPal Account.\n',
      operationId: 'PostPayPalAccountDeactivation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PayPalAccountSchema) } },
          description: 'PayPal Account was deactivated.',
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
      summary: 'Deactivate a PayPal Account',
      tags: ['PayPal Accounts'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
