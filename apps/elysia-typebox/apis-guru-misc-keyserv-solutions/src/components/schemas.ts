import { t } from 'elysia'

export const ApiCredentialsSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
    serial: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ApiKeySchema = t.Object(
  {
    key: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CountOfSchema = t.Object(
  { count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })) },
  { additionalProperties: false },
)

export const CurrentKeySchema = t.Object(
  { current: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const ExpirySchema = t.Object(
  { expires: t.Optional(t.Date()), time: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const FindCredentialsSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
    serial: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KeyViewSchema = t.Object(
  {
    action: t.String({ minLength: 1 }),
    callbackOnModify: t.Boolean({ title: 'Callback On Modified' }),
    callbackUrl: t.Optional(
      t.Union([
        t.String({ format: 'uri', minLength: 0, maxLength: 800, title: 'Callback Url' }),
        t.Null(),
      ]),
    ),
    commenced: t.Date({ title: 'Start From' }),
    created: t.Optional(t.Date()),
    current: t.Optional(t.Boolean()),
    custom: t.Optional(t.Unknown()),
    frequency: t.String({ minLength: 1 }),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 80 }), t.Null()])),
    serial: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
    updated: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProductCreateModifySchema = t.Object(
  {
    custom: t.Optional(t.Unknown()),
    key: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    serial: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SubscriptionViewSchema = t.Object(
  {
    action: t.String({ minLength: 1 }),
    callbackOnModify: t.Boolean({ title: 'Callback On Modified' }),
    callbackUrl: t.Optional(
      t.Union([
        t.String({ format: 'uri', minLength: 0, maxLength: 800, title: 'Callback Url' }),
        t.Null(),
      ]),
    ),
    commenced: t.Date({ title: 'Start From' }),
    created: t.Optional(t.Date()),
    custom: t.Optional(t.Unknown()),
    frequency: t.String({ minLength: 1 }),
    keys: t.Optional(t.Union([t.Array(KeyViewSchema), t.Null()])),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 80 }), t.Null()])),
    updated: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProductViewSchema = t.Object(
  {
    created: t.Optional(t.Date()),
    custom: t.Optional(t.Unknown()),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 80 }), t.Null()])),
    serial: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
    subscriptions: t.Optional(t.Union([t.Array(SubscriptionViewSchema), t.Null()])),
    updated: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionCreateModifySchema = t.Object(
  {
    action: t.String({ minLength: 1 }),
    callbackOnModify: t.Optional(t.Union([t.Boolean(), t.Null()])),
    callbackUrl: t.Optional(
      t.Union([
        t.String({ format: 'uri', minLength: 0, maxLength: 800, title: 'Callback Url' }),
        t.Null(),
      ]),
    ),
    custom: t.Optional(t.Unknown()),
    frequency: t.String({ minLength: 1 }),
    key: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 80 }), t.Null()])),
    serial: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      }),
    ),
    startFrom: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)
