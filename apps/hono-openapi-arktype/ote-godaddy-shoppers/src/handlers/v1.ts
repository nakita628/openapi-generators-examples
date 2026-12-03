import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  ErrorLimitSchema,
  PasswordErrorSchema,
  SecretSchema,
  ShopperSchema,
  ShopperIdSchema,
  ShopperStatusSchema,
  ShopperUpdateSchema,
  SubaccountCreateSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/shoppers/subaccount',
    describeRoute({
      operationId: 'createSubaccount',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(ShopperIdSchema) },
            'application/json': { schema: resolver(ShopperIdSchema) },
            'application/xml': { schema: resolver(ShopperIdSchema) },
            'text/javascript': { schema: resolver(ShopperIdSchema) },
            'text/xml': { schema: resolver(ShopperIdSchema) },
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
          description: '`subaccount` does not fulfill the schema',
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
      summary: 'Create a Subaccount owned by the authenticated Reseller',
      tags: ['v1'],
    }),
    validator('json', SubaccountCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shoppers/:shopperId',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(ShopperSchema) },
            'application/json': { schema: resolver(ShopperSchema) },
            'application/xml': { schema: resolver(ShopperSchema) },
            'text/javascript': { schema: resolver(ShopperSchema) },
            'text/xml': { schema: resolver(ShopperSchema) },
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
      summary: 'Get details for the specified Shopper',
      tags: ['v1'],
    }),
    validator('param', type({ shopperId: 'string' })),
    validator(
      'query',
      type({
        'includes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'customerId'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shoppers/:shopperId',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'update',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(ShopperIdSchema) },
            'application/json': { schema: resolver(ShopperIdSchema) },
            'application/xml': { schema: resolver(ShopperIdSchema) },
            'text/javascript': { schema: resolver(ShopperIdSchema) },
            'text/xml': { schema: resolver(ShopperIdSchema) },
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
          description: '`Shopper` does not fulfill the schema',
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
      summary: 'Update details for the specified Shopper',
      tags: ['v1'],
    }),
    validator('param', type({ shopperId: 'string' })),
    validator('json', ShopperUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shoppers/:shopperId',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>Shopper deletion is not supported in OTE</li><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'delete',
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
        '409': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Active and locked shoppers cannot be deleted',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Shopper ID is not supplied or invalid',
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
      summary: 'Request the deletion of a shopper profile',
      tags: ['v1'],
    }),
    validator(
      'param',
      type({
        shopperId: type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
      }),
    ),
    validator('query', type({ auditClientIp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shoppers/:shopperId/factors/password',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>Password set is only supported by API Resellers setting subaccount passwords.</li><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'changePassword',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShopperIdSchema) } },
          description: 'Request was successful',
        },
        '400': {
          content: { 'application/json': { schema: resolver(PasswordErrorSchema) } },
          description: 'Request was not successful',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication info not sent or invalid',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: "Set subaccount's password",
      tags: ['v1'],
    }),
    validator('param', type({ shopperId: 'string' })),
    validator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shoppers/:shopperId/status',
    describeRoute({
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**. **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'getStatus',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(ShopperStatusSchema) },
            'application/json': { schema: resolver(ShopperStatusSchema) },
            'application/xml': { schema: resolver(ShopperStatusSchema) },
            'text/javascript': { schema: resolver(ShopperStatusSchema) },
            'text/xml': { schema: resolver(ShopperStatusSchema) },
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
          description: 'Shopper ID is not supplied or invalid',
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
      summary: 'Get details for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'param',
      type({
        shopperId: type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
      }),
    ),
    validator('query', type({ auditClientIp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
