import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  AccountDevicesSchema,
  AccountNonceSchema,
  AccountUpdateRequestSchema,
  AddPaymentMethodRequestSchema,
  BookmarkSchema,
  ChangePasswordRequestSchema,
  ChangePinRequestSchema,
  DeviceSchema,
  DeviceAuthorizationCodeSchema,
  DeviceRegistrationRequestSchema,
  EntitlementSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
  PaymentMethodSchema,
  ProfileCreationRequestSchema,
  ProfileDetailSchema,
  ProfileSummarySchema,
  ProfileUpdateRequestSchema,
  PurchaseSchema,
  PurchaseRequestSchema,
  ServiceErrorSchema,
  UserRatingSchema,
  WatchedSchema,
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

export const accountHandler = new Hono()
  .get(
    '/account',
    describeRoute({
      description:
        'Get the details of an account along with the profiles and entitlements under it.',
      operationId: 'getAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account',
    describeRoute({
      description:
        'Update the details of an account.\n\nWith the exception of the address, this supports partial updates, so you can send just the\nproperties you wish to update.\n\nWhen the address is provided any properties which are omitted from the address will be cleared.\n',
      operationId: 'updateAccount',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/billing/methods',
    describeRoute({
      description: 'Get the available payment methods under an account.',
      operationId: 'getPaymentMethods',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentMethodSchema))),
            },
          },
          description: 'The list of available payment methods.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/billing/methods',
    describeRoute({
      description: 'Add a new payment method to an account.',
      operationId: 'addPaymentMethod',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentMethodSchema)) },
          },
          description: 'The created payment method.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddPaymentMethodRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/billing/methods/:id',
    describeRoute({
      description: 'Get a payment method under an account.',
      operationId: 'getPaymentMethod',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentMethodSchema)) },
          },
          description: 'The payment method requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/billing/methods/:id',
    describeRoute({
      description: 'Remove a payment method from an account.',
      operationId: 'removePaymentMethod',
      responses: {
        '204': { description: 'Payment method removed.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/billing/purchases',
    describeRoute({
      description: 'Get a list of all purchases made under an account.',
      operationId: 'getPurchases',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PurchaseSchema))),
            },
          },
          description: 'A list of all purchases made under the account.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/billing/purchases',
    describeRoute({
      description:
        'Purchase a plan or item offer.\nThe result of a successful transaction is a new entitlement.\n',
      operationId: 'makePurchase',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementSchema)) },
          },
          description: 'The entitlement for the purchased plan or item.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PurchaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/billing/subscriptions/:id',
    describeRoute({
      description:
        'Renew a cancelled subscription or switch subscription to a different plan.\n\nWhen renewing a cancelled subscription membership, hit this endpoint with\nthe id of subscription to renew.\n\nTo switch plans provide the id of the current active subscription membership\nof the account, and in the query specify the id of the plan to switch to.\n',
      operationId: 'updateSubscription',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.Optional(Type.String()),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/billing/subscriptions/:id',
    describeRoute({
      description:
        'Cancel a plan subscription.\n\nA cancelled subscription will continue to be valid until the subscription\nexpiry date or next renewal date.\n',
      operationId: 'cancelSubscription',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/devices',
    describeRoute({
      description:
        'Get all devices registered under this account.\n\nAlso includes information around device registration and deregistration limits.\n',
      operationId: 'getDevices',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountDevicesSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/devices',
    describeRoute({
      description:
        'Register a playback device under an account.\n\nIf a device with the same id already exists a `409` conflict will be returned.\n',
      operationId: 'registerDevice',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'A device with the provided id already exists.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeviceRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/devices/authorization',
    describeRoute({
      description:
        'Authorize a device from a generated device authorization code.\n\nThis is the second step in the process of authorizing a device by pin code.\n\nFirstly the device must request a generated authorization code via the\n`/authorization/device/code` endpoint.\n\nThis endpoint then authorizes the device associated with the code to sign in\nto a user account. Typically this endpoint will be called from a page\npresented in the web app under the account section.\n\nOnce authorized, the device will then be able to sign in to that account\nvia the `/authorization/device` endpoint, without needing to provide the \ncredentials of the user.\n',
      operationId: 'authorizeDevice',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeviceAuthorizationCodeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/devices/:id',
    describeRoute({
      description: 'Get a registered device.',
      operationId: 'getDevice',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/devices/:id',
    describeRoute({
      description: 'Deregister a playback device from an account.',
      operationId: 'deregisterDevice',
      responses: {
        '204': { description: 'Device deregistered.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/devices/:id/name',
    describeRoute({
      description: 'Rename a device',
      operationId: 'renameDevice',
      responses: {
        '204': { description: 'Device renamed.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/entitlements',
    describeRoute({
      description:
        'Get all entitlements under the account.\n\nThis list is returned under the call to get account information so a call here is\nonly required when wishing to refresh a local copy of entitlements.\n',
      operationId: 'getEntitlements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EntitlementSchema))),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/items/:id/videos',
    describeRoute({
      description:
        "Get the video files associated with an item given maximum resolution, device type\nand one or more delivery types.\n\nThis endpoint accepts an Account Catalog token, however if when requesting\nplayback files you receive an *403 status code with error code 1* then the file\nyou're requesting is classification restricted. This means you should switch\nto target the `/account/items/{id}/videos-guarded` endpoint, passing it an Account\nPlayback token. If not already obtained, this token can be requested via the\n`/itv/pinauthorization` endpoint with an account level pin.\n\nFor convenience you may also access free / public files through this endpoint\ninstead of the /items/{id}/videos endpoint, when authenticated.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n",
      operationId: 'getItemMediaFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MediaFileSchema))),
            },
          },
          description:
            'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delivery: Type.Array(
            Type.Union([
              Type.Literal('stream'),
              Type.Literal('progressive'),
              Type.Literal('download'),
            ]),
          ),
          resolution: Type.Union([
            Type.Literal('HD-4K'),
            Type.Literal('HD-1080'),
            Type.Literal('HD-720'),
            Type.Literal('SD'),
            Type.Literal('External'),
          ]),
          formats: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('mp4'),
                Type.Literal('mpd'),
                Type.Literal('hls'),
                Type.Literal('external'),
              ]),
            ),
          ),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/items/:id/videos-guarded',
    describeRoute({
      description:
        'Get the video files associated with an item given maximum resolution, device type\nand one or more delivery types.\n\nThis endpoint is identical to the `/account/items/{id}/videos` however it expects\nan Account Playback token. This token, and in association this endpoint, is specifically\nfor use when playback files are classification restricted and require an account\nlevel pin to access them.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n',
      operationId: 'getItemMediaFilesGuarded',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MediaFileSchema))),
            },
          },
          description:
            'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Playback'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delivery: Type.Array(
            Type.Union([
              Type.Literal('stream'),
              Type.Literal('progressive'),
              Type.Literal('download'),
            ]),
          ),
          resolution: Type.Union([
            Type.Literal('HD-4K'),
            Type.Literal('HD-1080'),
            Type.Literal('HD-720'),
            Type.Literal('SD'),
            Type.Literal('External'),
          ]),
          formats: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('mp4'),
                Type.Literal('mpd'),
                Type.Literal('hls'),
                Type.Literal('external'),
              ]),
            ),
          ),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/nonce',
    describeRoute({
      description:
        'Generate a new account nonce.\n\nA nonce may be required to help sign a response from a third party\nservice which will be passed back to these services.\n\nFor example a Facebook single-sign-on request initiated by a client\napplication may first get a nonce from here to include in the request.\nFacebook will then include the nonce in the auth token it issues. This\ntoken can be passed back to our services and the nonce checked for validity.\n',
      operationId: 'generateNonce',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountNonceSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/password',
    describeRoute({
      description: 'Change the password of an account.\n\nThe expected token scope is Settings.\n',
      operationId: 'changePassword',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChangePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/pin',
    describeRoute({
      description: 'Change the pin of an account.',
      operationId: 'changePin',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChangePinRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile',
    describeRoute({
      description:
        'Get the details of the active profile, including watched, bookmarked and rated items.',
      operationId: 'getProfile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileDetailSchema)) },
          },
          description: 'Details of the active profile.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/bookmarks',
    describeRoute({
      description:
        'Get the map of bookmarked item ids (itemId => creationDate) under the active profile.',
      operationId: 'getBookmarks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.String({ format: 'date-time' })),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/bookmarks/list',
    describeRoute({
      description: 'Returns the list of bookmarked items under the active profile.',
      operationId: 'getBookmarkList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemListSchema)) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          item_type: Type.Optional(
            Type.Union([
              Type.Literal('movie'),
              Type.Literal('show'),
              Type.Literal('season'),
              Type.Literal('episode'),
              Type.Literal('program'),
              Type.Literal('link'),
              Type.Literal('trailer'),
              Type.Literal('channel'),
              Type.Literal('customAsset'),
            ]),
          ),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/bookmarks/:itemId',
    describeRoute({
      description: 'Get the bookmark for an item under the active profile.',
      operationId: 'getItemBookmark',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BookmarkSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/profile/bookmarks/:itemId',
    describeRoute({
      description:
        "Bookmark an item under the active profile.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      operationId: 'bookmarkItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BookmarkSchema)) } },
          description: 'Bookmark created.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/profile/bookmarks/:itemId',
    describeRoute({
      description: 'Unbookmark an item under the active profile.',
      operationId: 'deleteItemBookmark',
      responses: {
        '204': { description: 'Bookmark deleted.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/continue-watching/list',
    describeRoute({
      description:
        'Returns a list of items which have been watched but not completed under the active\nprofile.\n\nMultiple episodes under the same show may be watched or in progress, however only a\nsingle item belonging to a particular show will be included in the returned list.\n\nThe next episode to continue watching for a particular show will be the most recent\nincompletely watched episode, or the next episode following the most recently\ncompletely watched episode. Based on the specified `show_item_type` type, either the next\nepisode, the season of the next episode, or the show will be included in the list.\n',
      operationId: 'getContinueWatchingList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemListSchema)) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          show_item_type: Type.Optional(
            Type.Union([Type.Literal('episode'), Type.Literal('season'), Type.Literal('show')], {
              default: 'episode',
            }),
          ),
          include: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('episode'), Type.Literal('season'), Type.Literal('show')]),
              { default: [] },
            ),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_rating: Type.Optional(Type.String()),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/items/:itemId/next',
    describeRoute({
      description:
        'Returns the next item to play given a source item id.\n\nFor an unwatched show it returns the first episode available to the account.\n\nFor a watched show it returns the last incompletely watched episode by the profile,\nor the episode that immediately follows the last completely watched episode \nor nothing.\n\nFor an episode it always returns the immediately following episode, if available to\nthe account, or nothing.\n\nIf the response does not contain a `next` property then no item was found.\n',
      operationId: 'getNextPlaybackItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NextPlaybackItemSchema)) },
          },
          description: 'The detail of the next item to play.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_rating: Type.Optional(Type.String()),
          expand: Type.Optional(Type.Union([Type.Literal('parent'), Type.Literal('ancestors')])),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/ratings',
    describeRoute({
      description:
        'Get the map of rated item ids (itemId => rating out of 10) under the active profile.',
      operationId: 'getRatings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Integer()))),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/ratings/list',
    describeRoute({
      description: 'Returns the list of rated items under the active profile.',
      operationId: 'getRatingsList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemListSchema)) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          order_by: Type.Optional(
            Type.Union([Type.Literal('date-added'), Type.Literal('date-modified')], {
              default: 'date-added',
            }),
          ),
          item_type: Type.Optional(
            Type.Union([
              Type.Literal('movie'),
              Type.Literal('show'),
              Type.Literal('season'),
              Type.Literal('episode'),
              Type.Literal('program'),
              Type.Literal('link'),
              Type.Literal('trailer'),
              Type.Literal('channel'),
              Type.Literal('customAsset'),
            ]),
          ),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/ratings/:itemId',
    describeRoute({
      description: 'Get the rating info for an item under the active profile.',
      operationId: 'getItemRating',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserRatingSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/profile/ratings/:itemId',
    describeRoute({
      description:
        "Rate an item under the active profile.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      operationId: 'rateItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserRatingSchema)) },
          },
          description: 'OK.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rating: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/watched',
    describeRoute({
      description:
        'Get the map of watched item ids (itemId => last playhead position) under the active profile.',
      operationId: 'getWatched',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), WatchedSchema))),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/profile/watched',
    describeRoute({
      description:
        'Remove the watched status of items under the active profile. Passing in\nspecific `itemId`s to the `item_ids` query parameter will cause only these\nitems to be removed. **If this list is missing all watched items will be\nremoved**\n',
      operationId: 'deleteWatched',
      responses: {
        '204': { description: 'Watched statuses deleted.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          item_ids: Type.Optional(
            Type.Array(Type.String({ minLength: 1, description: 'itemId to delete' }), {
              minItems: 1,
            }),
          ),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/watched/list',
    describeRoute({
      description: 'Returns the list of watched items under the active profile.',
      operationId: 'getWatchedList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemListSchema)) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          completed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          order_by: Type.Optional(
            Type.Union([Type.Literal('date-added'), Type.Literal('date-modified')], {
              default: 'date-added',
            }),
          ),
          item_type: Type.Optional(
            Type.Union([
              Type.Literal('movie'),
              Type.Literal('show'),
              Type.Literal('season'),
              Type.Literal('episode'),
              Type.Literal('program'),
              Type.Literal('link'),
              Type.Literal('trailer'),
              Type.Literal('channel'),
              Type.Literal('customAsset'),
            ]),
          ),
          device: Type.Optional(Type.String({ default: 'web_browser' })),
          sub: Type.Optional(Type.String()),
          segments: Type.Optional(Type.Array(Type.String())),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/watched/:itemId',
    describeRoute({
      description: 'Get the watched status info for an item under the active profile.',
      operationId: 'getItemWatchedStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WatchedSchema)) } },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/profile/watched/:itemId',
    describeRoute({
      description:
        "Record the watched playhead position of a video under the active profile.\n\nCan be used later to resume a video from where it was last watched.\n\nCreates one if it doesn't exist, overwrites one if it does.\n",
      operationId: 'setItemWatchedStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WatchedSchema)) } },
          description: 'OK.',
        },
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          position: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/profiles',
    describeRoute({
      description: 'Create a new profile under the active account.',
      operationId: 'createProfile',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileDetailSchema)) },
          },
          description: 'Details of the created profile.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfileCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profiles/:id',
    describeRoute({
      description: 'Get the summary of a profile with a specific id under the active account.',
      operationId: 'getProfileWithId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileSummarySchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/profiles/:id',
    describeRoute({
      description:
        'Delete a profile with a specific id under the active account.\n\nNote that you cannot delete the primary profile.\n',
      operationId: 'deleteProfileWithId',
      responses: {
        '204': { description: 'Profile deleted.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/profiles/:id',
    describeRoute({
      description:
        'Update the summary of a profile with a specific id under the active account.\n\nThis supports partial updates so you can send just the properties you wish to update.\n',
      operationId: 'updateProfileWithId',
      responses: {
        '204': { description: 'Profile updated.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfileUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/request-email-verification',
    describeRoute({
      description:
        "Request that the email address tied to an account be verified.\n\nThis will send a verification email to the email address of the primary profile containing\na link which, once clicked, completes the verification process via the /verify-email endpoint.\n\nNote that when an account is created this email is sent automatically so there's no need\nto call this directly.\n\nIf the user doesn't click the link before it expires then this endpoint can be called\nto request a new verification email. In the future it may also be used if we add support\nfor changing an account email address.\n",
      operationId: 'requestEmailVerification',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Invalid access token.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
