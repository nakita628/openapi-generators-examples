import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionListSchema)) },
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
          description: 'Invalid query parameter (custom message returned for each parameter)',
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
      summary: 'Retrieve a list of Subscriptions for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productGroupKeys: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includes: Schema.optionalKey(
            Schema.Union([Schema.Literal('addons'), Schema.Literal('relations')]),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.Literals(['expiresAt', '-expiresAt']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-expiresAt')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-shopper-id': Schema.optionalKey(Schema.String),
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProductGroupSchema))),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProductGroupSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProductGroupSchema))),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProductGroupSchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProductGroupSchema))),
            },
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
      summary: 'Retrieve a list of ProductGroups for the specified Shopper',
      tags: ['v1'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-shopper-id': Schema.optionalKey(Schema.String),
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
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
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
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
          description: 'Invalid Subscription Id',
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
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Retrieve details for the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-shopper-id': Schema.optionalKey(Schema.String),
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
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
          description:
            'Failed to determine if the domain is protected (invalid domain ID)<br>Invalid Subscription Id<br>The Office 365 Subscription cannot be cancelled (shopper is migrating)<br>The Subscription cannot be cancelled<br>The Subscription cannot be cancelled (PFID is disabled for cancellation)<br>The Subscription cannot be cancelled (domain is protected)<br>The domain alert Subscription cannot be cancelled',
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
          description:
            'Failed to determine if the Office 365 account is migrating<br>Failed to determine if the domain alert is cancellable<br>Failed to determine if the domain is protected<br>Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Cancel the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Authenticated user is not allowed access <br> This method only supports JWT authentication',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Subscription not found <br> Payment profile not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update details for the specified Subscription',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUpdateSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentProfileId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Unique identifier of the payment profile you want to be used for automatic renewal',
              }),
          ),
          renewAuto: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Whether or not you want the Subscription renew automatically',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
