import { t, type UnwrapSchema } from 'elysia'

export const CmsModel = {
  getCmsAuditLogs202609CmsAuditLogsV3Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    eventType: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    objectId: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    objectType: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    userId: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
} as const

export type CmsModel = { [k in keyof typeof CmsModel]: UnwrapSchema<(typeof CmsModel)[k]> }
