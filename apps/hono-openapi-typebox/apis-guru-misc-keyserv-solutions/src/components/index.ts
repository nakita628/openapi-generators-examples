import { Type, type Static } from 'typebox'

export const ApiCredentialsSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    serial: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ApiCredentials', additionalProperties: false },
)

export type ApiCredentials = Static<typeof ApiCredentialsSchema>

export const ApiKeySchema = Type.Object(
  { key: Type.Optional(Type.String()) },
  { ref: 'ApiKey', additionalProperties: false },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const CountOfSchema = Type.Object(
  { count: Type.Optional(Type.Integer()) },
  { ref: 'CountOf', additionalProperties: false },
)

export type CountOf = Static<typeof CountOfSchema>

export const CurrentKeySchema = Type.Object(
  { current: Type.Optional(Type.Boolean()) },
  { ref: 'CurrentKey', additionalProperties: false },
)

export type CurrentKey = Static<typeof CurrentKeySchema>

export const ExpirySchema = Type.Object(
  {
    expires: Type.Optional(Type.String({ format: 'date-time' })),
    time: Type.Optional(Type.String()),
  },
  { ref: 'Expiry', additionalProperties: false },
)

export type Expiry = Static<typeof ExpirySchema>

export const FindCredentialsSchema = Type.Object(
  { key: Type.Optional(Type.String()), serial: Type.Optional(Type.String()) },
  { ref: 'FindCredentials', additionalProperties: false },
)

export type FindCredentials = Static<typeof FindCredentialsSchema>

export const KeyViewSchema = Type.Object(
  {
    action: Type.String({ minLength: 1 }),
    callbackOnModify: Type.Boolean(),
    callbackUrl: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 0, maxLength: 800 }), Type.Null()]),
    ),
    commenced: Type.String({ format: 'date-time', minLength: 1 }),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    current: Type.Optional(Type.Boolean()),
    custom: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    frequency: Type.String({ minLength: 1 }),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 80 }), Type.Null()])),
    serial: Type.Optional(Type.String()),
    updated: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'KeyView', additionalProperties: false },
)

export type KeyView = Static<typeof KeyViewSchema>

export const ProductCreateModifySchema = Type.Object(
  {
    custom: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    key: Type.Optional(Type.String()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serial: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProductCreateModify', additionalProperties: false },
)

export type ProductCreateModify = Static<typeof ProductCreateModifySchema>

export const SubscriptionViewSchema = Type.Object(
  {
    action: Type.String({ minLength: 1 }),
    callbackOnModify: Type.Boolean(),
    callbackUrl: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 0, maxLength: 800 }), Type.Null()]),
    ),
    commenced: Type.String({ format: 'date-time', minLength: 1 }),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    custom: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    frequency: Type.String({ minLength: 1 }),
    keys: Type.Optional(Type.Union([Type.Array(KeyViewSchema), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 80 }), Type.Null()])),
    updated: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'SubscriptionView', additionalProperties: false },
)

export type SubscriptionView = Static<typeof SubscriptionViewSchema>

export const ProductViewSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    custom: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 80 }), Type.Null()])),
    serial: Type.Optional(Type.String()),
    subscriptions: Type.Optional(Type.Union([Type.Array(SubscriptionViewSchema), Type.Null()])),
    updated: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'ProductView', additionalProperties: false },
)

export type ProductView = Static<typeof ProductViewSchema>

export const SubscriptionCreateModifySchema = Type.Object(
  {
    action: Type.String({ minLength: 1 }),
    callbackOnModify: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    callbackUrl: Type.Optional(
      Type.Union([Type.String({ format: 'uri', minLength: 0, maxLength: 800 }), Type.Null()]),
    ),
    custom: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    frequency: Type.String({ minLength: 1 }),
    key: Type.Optional(Type.String()),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 80 }), Type.Null()])),
    serial: Type.Optional(Type.String()),
    startFrom: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionCreateModify', additionalProperties: false },
)

export type SubscriptionCreateModify = Static<typeof SubscriptionCreateModifySchema>
