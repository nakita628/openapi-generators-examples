import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(PayPalAccountSchema).array()) } },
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
      type({
        'filter?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': 'string',
        'expand?': 'string',
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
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
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
