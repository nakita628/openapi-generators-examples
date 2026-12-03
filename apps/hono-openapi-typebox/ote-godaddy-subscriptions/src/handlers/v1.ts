import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  ErrorLimitSchema,
  ProductGroupSchema,
  SubscriptionSchema,
  SubscriptionListSchema,
  SubscriptionUpdateSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .get(
    '/v1/subscriptions',
    describeRoute({
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(SubscriptionListSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionListSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SubscriptionListSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(SubscriptionListSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SubscriptionListSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Invalid query parameter (custom message returned for each parameter)',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of Subscriptions for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          productGroupKeys: Type.Optional(Type.Array(Type.String())),
          includes: Type.Optional(Type.Union([Type.Literal('addons'), Type.Literal('relations')])),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 2000,
                () => 'must be <= 2000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('expiresAt'), Type.Literal('-expiresAt')], {
              default: '-expiresAt',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-shopper-id': Type.Optional(Type.String()),
          'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
        }),
      ),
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
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProductGroupSchema))),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProductGroupSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProductGroupSchema))),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProductGroupSchema))),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(ProductGroupSchema))) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieve a list of ProductGroups for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-shopper-id': Type.Optional(Type.String()),
          'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
        }),
      ),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Invalid Subscription Id',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Retrieve details for the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-shopper-id': Type.Optional(Type.String()),
          'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
        }),
      ),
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
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Failed to determine if the domain is protected (invalid domain ID)<br>Invalid Subscription Id<br>The Office 365 Subscription cannot be cancelled (shopper is migrating)<br>The Subscription cannot be cancelled<br>The Subscription cannot be cancelled (PFID is disabled for cancellation)<br>The Subscription cannot be cancelled (domain is protected)<br>The domain alert Subscription cannot be cancelled',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Failed to determine if the Office 365 account is migrating<br>Failed to determine if the domain alert is cancellable<br>Failed to determine if the domain is protected<br>Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Cancel the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-shopper-id': Type.Optional(Type.String()) })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Authenticated user is not allowed access <br> This method only supports JWT authentication',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Subscription not found <br> Payment profile not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update details for the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator('json', toStandardSchemaV1(SubscriptionUpdateSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          paymentProfileId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          renewAuto: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
