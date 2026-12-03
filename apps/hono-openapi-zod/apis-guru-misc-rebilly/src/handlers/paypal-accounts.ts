import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(PayPalAccountSchema)) } },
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
      z.object({
        filter: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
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
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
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
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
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
