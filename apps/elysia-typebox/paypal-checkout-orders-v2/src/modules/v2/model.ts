import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  ordersCreateHeaders: t.Object({
    'paypal-request-id': t.Optional(
      t.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 108 }),
    ),
    'paypal-partner-attribution-id': t.Optional(
      t.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 36 }),
    ),
    'paypal-client-metadata-id': t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9-{}(),]*$',
        minLength: 1,
        maxLength: 68,
        title: 'GUID',
        description: 'A Globally Unique Identifier (GUID) value.',
      }),
    ),
    prefer: t.Optional(
      t.String({
        pattern: '^[a-zA-Z=,-]*$',
        minLength: 1,
        maxLength: 25,
        default: 'return=minimal',
      }),
    ),
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
    'paypal-auth-assertion': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      }),
    ),
  }),
  ordersGetParams: t.Object({
    id: t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
  }),
  ordersGetQuery: t.Object({
    fields: t.Optional(t.String({ pattern: '^[a-z_]*$', minLength: 0, maxLength: 2147483647 })),
  }),
  ordersGetHeaders: t.Object({
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
    'paypal-auth-assertion': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      }),
    ),
  }),
  ordersPatchParams: t.Object({
    id: t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
  }),
  ordersPatchHeaders: t.Object({
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
    'paypal-auth-assertion': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      }),
    ),
  }),
  ordersConfirmParams: t.Object({
    id: t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
  }),
  ordersConfirmHeaders: t.Object({
    'paypal-client-metadata-id': t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9-{}(),]*$',
        minLength: 1,
        maxLength: 68,
        title: 'GUID',
        description: 'A Globally Unique Identifier (GUID) value.',
      }),
    ),
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
    'paypal-auth-assertion': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      }),
    ),
    prefer: t.Optional(
      t.String({ pattern: '^[a-zA-Z=]*$', minLength: 1, maxLength: 25, default: 'return=minimal' }),
    ),
  }),
  ordersAuthorizeParams: t.Object({
    id: t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
  }),
  ordersAuthorizeHeaders: t.Object({
    'paypal-request-id': t.Optional(
      t.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 108 }),
    ),
    prefer: t.Optional(
      t.String({
        pattern: '^[a-zA-Z=,-]*$',
        minLength: 1,
        maxLength: 25,
        default: 'return=minimal',
      }),
    ),
    'paypal-client-metadata-id': t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9-{}(),]*$',
        minLength: 1,
        maxLength: 68,
        title: 'GUID',
        description: 'A Globally Unique Identifier (GUID) value.',
      }),
    ),
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
    'paypal-auth-assertion': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      }),
    ),
  }),
  ordersCaptureParams: t.Object({
    id: t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
  }),
  ordersCaptureHeaders: t.Object({
    'paypal-request-id': t.Optional(
      t.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 108 }),
    ),
    prefer: t.Optional(
      t.String({
        pattern: '^[a-zA-Z=,-]*$',
        minLength: 1,
        maxLength: 25,
        default: 'return=minimal',
      }),
    ),
    'paypal-client-metadata-id': t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9-{}(),]*$',
        minLength: 1,
        maxLength: 68,
        title: 'GUID',
        description: 'A Globally Unique Identifier (GUID) value.',
      }),
    ),
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
    'paypal-auth-assertion': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      }),
    ),
  }),
  ordersTrackCreateParams: t.Object({
    id: t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
  }),
  ordersTrackCreateHeaders: t.Object({
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
    'paypal-auth-assertion': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      }),
    ),
  }),
  ordersTrackersPatchParams: t.Object({
    id: t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
    tracker_id: t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
  }),
  ordersTrackersPatchHeaders: t.Object({
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
    'paypal-auth-assertion': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      }),
    ),
  }),
  serverCallbackHeaders: t.Object({
    authorization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
      }),
    ),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
