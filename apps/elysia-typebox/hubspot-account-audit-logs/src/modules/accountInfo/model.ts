import { t, type UnwrapSchema } from 'elysia'

export const AccountInfoModel = {
  getAccountInfo202609ActivityAuditLogsQuery: t.Object({
    actingUserId: t.Optional(
      t.Array(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
        { example: null },
      ),
    ),
    after: t.Optional(t.String({ example: null })),
    fillFinalTimestamp: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    occurredAfter: t.Optional(t.Date({ example: null })),
    occurredBefore: t.Optional(t.Date({ example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  getAccountInfo202609ActivityLoginQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    userId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getAccountInfo202609ActivitySecurityQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    fromTimestamp: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    toTimestamp: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    userId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
} as const

export type AccountInfoModel = {
  [k in keyof typeof AccountInfoModel]: UnwrapSchema<(typeof AccountInfoModel)[k]>
}
