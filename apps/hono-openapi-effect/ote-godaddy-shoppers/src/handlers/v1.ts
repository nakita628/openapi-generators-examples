import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`subaccount` does not fulfill the schema',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a Subaccount owned by the authenticated Reseller',
      tags: ['v1'],
    }),
    validator('json', Schema.toStandardSchemaV1(SubaccountCreateSchema)),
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
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ShopperSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ShopperSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ShopperSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ShopperSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ShopperSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get details for the specified Shopper',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shopperId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('customerId'))),
            ),
          ),
        }),
      ),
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
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '`Shopper` does not fulfill the schema',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update details for the specified Shopper',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shopperId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ShopperUpdateSchema)),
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
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '409': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Active and locked shoppers cannot be deleted',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Shopper ID is not supplied or invalid',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Request the deletion of a shopper profile',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ auditClientIp: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ShopperIdSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasswordErrorSchema)),
            },
          },
          description: 'Request was not successful',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: "Set subaccount's password",
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shopperId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SecretSchema)),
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
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ShopperStatusSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShopperStatusSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ShopperStatusSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ShopperStatusSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ShopperStatusSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Shopper ID is not supplied or invalid',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get details for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ auditClientIp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
