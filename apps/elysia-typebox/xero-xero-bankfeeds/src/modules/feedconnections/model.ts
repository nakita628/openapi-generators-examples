import { t, type UnwrapSchema } from 'elysia'

export const FeedconnectionsModel = {
  getFeedConnectionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100 })),
  }),
  getFeedConnectionsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createFeedConnectionsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getFeedConnectionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getFeedConnectionHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  deleteFeedConnectionsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type FeedconnectionsModel = {
  [k in keyof typeof FeedconnectionsModel]: UnwrapSchema<(typeof FeedconnectionsModel)[k]>
}
