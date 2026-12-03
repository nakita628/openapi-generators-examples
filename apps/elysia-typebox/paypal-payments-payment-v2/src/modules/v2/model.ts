import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  authorizationsGetParams: t.Object({
    authorization_id: t.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
  }),
  authorizationsGetHeaders: t.Object({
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
  authorizationsCaptureParams: t.Object({
    authorization_id: t.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
  }),
  authorizationsCaptureHeaders: t.Object({
    'paypal-request-id': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description: 'A unique ID identifying the request header for idempotency purposes.',
      }),
    ),
    prefer: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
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
  authorizationsReauthorizeParams: t.Object({
    authorization_id: t.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
  }),
  authorizationsReauthorizeHeaders: t.Object({
    'paypal-request-id': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description: 'A unique ID identifying the request header for idempotency purposes.',
      }),
    ),
    prefer: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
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
  authorizationsVoidParams: t.Object({
    authorization_id: t.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
  }),
  authorizationsVoidHeaders: t.Object({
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
    'paypal-request-id': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description: 'A unique ID identifying the request header for idempotency purposes.',
      }),
    ),
    prefer: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        default: 'return=minimal',
      }),
    ),
  }),
  capturesGetParams: t.Object({
    capture_id: t.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
  }),
  capturesGetHeaders: t.Object({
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
  capturesRefundParams: t.Object({
    capture_id: t.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
  }),
  capturesRefundHeaders: t.Object({
    'paypal-request-id': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description: 'A unique ID identifying the request header for idempotency purposes.',
      }),
    ),
    prefer: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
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
  findEligibleMethodsHeaders: t.Object({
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
    'user-agent': t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 16000,
        title: 'Schema Object for standard headers',
        description:
          'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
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
  }),
  refundsGetParams: t.Object({
    refund_id: t.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
  }),
  refundsGetHeaders: t.Object({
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
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
