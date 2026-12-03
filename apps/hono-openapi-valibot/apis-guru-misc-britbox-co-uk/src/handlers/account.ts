import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const accountHandler = new Hono()
  .get(
    '/account',
    describeRoute({
      description:
        'Get the details of an account along with the profiles and entitlements under it.',
      operationId: 'getAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', AccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/billing/methods',
    describeRoute({
      description: 'Get the available payment methods under an account.',
      operationId: 'getPaymentMethods',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PaymentMethodSchema)) } },
          description: 'The list of available payment methods.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(PaymentMethodSchema) } },
          description: 'The created payment method.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', AddPaymentMethodRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/billing/methods/:id',
    describeRoute({
      description: 'Get a payment method under an account.',
      operationId: 'getPaymentMethod',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentMethodSchema) } },
          description: 'The payment method requested.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(v.array(PurchaseSchema)) } },
          description: 'A list of all purchases made under the account.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(EntitlementSchema) } },
          description: 'The entitlement for the purchased plan or item.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', PurchaseRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          planId: v.string(),
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Commerce'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(AccountDevicesSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'A device with the provided id already exists.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', DeviceRegistrationRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', DeviceAuthorizationCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/devices/:id',
    describeRoute({
      description: 'Get a registered device.',
      operationId: 'getDevice',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        name: v.string(),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(EntitlementSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(v.array(MediaFileSchema)) } },
          description:
            'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        delivery: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['stream', 'progressive', 'download'])),
        ),
        resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
          ),
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(MediaFileSchema)) } },
          description:
            'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Playback'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        delivery: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['stream', 'progressive', 'download'])),
        ),
        resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
          ),
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(AccountNonceSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', ChangePasswordRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Settings'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', ChangePinRequestSchema),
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
          content: { 'application/json': { schema: resolver(ProfileDetailSchema) } },
          description: 'Details of the active profile.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', v.object({ itemId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
          description: 'Bookmark created.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', v.object({ itemId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', v.object({ itemId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.object({
        show_item_type: v.optional(v.picklist(['episode', 'season', 'show']), 'episode'),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['episode', 'season', 'show'])),
          ),
          [],
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        max_rating: v.optional(v.string()),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(NextPlaybackItemSchema) } },
          description: 'The detail of the next item to play.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', v.object({ itemId: v.string() })),
    validator(
      'query',
      v.object({
        max_rating: v.optional(v.string()),
        expand: v.optional(v.picklist(['parent', 'ancestors'])),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        order_by: v.optional(v.picklist(['date-added', 'date-modified']), 'date-added'),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(UserRatingSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', v.object({ itemId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(UserRatingSchema) } },
          description: 'OK.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', v.object({ itemId: v.string() })),
    validator(
      'query',
      v.object({
        rating: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
            'application/json': { schema: resolver(v.record(v.string(), WatchedSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          item_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('itemId to delete')),
            ),
            v.minLength(1),
          ),
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        completed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        order_by: v.optional(v.picklist(['date-added', 'date-modified']), 'date-added'),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(WatchedSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', v.object({ itemId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(WatchedSchema) } },
          description: 'OK.',
        },
        '204': { description: 'OK' },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ profileAuth: ['Catalog'] }],
      tags: ['profile'],
    }),
    validator('param', v.object({ itemId: v.string() })),
    validator(
      'query',
      v.object({
        position: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(ProfileDetailSchema) } },
          description: 'Details of the created profile.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', ProfileCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profiles/:id',
    describeRoute({
      description: 'Get the summary of a profile with a specific id under the active account.',
      operationId: 'getProfileWithId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileSummarySchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', ProfileUpdateRequestSchema),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['account'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
