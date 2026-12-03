import { t, type UnwrapSchema } from 'elysia'

export const ItemsModel = {
  getItemsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getItemsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createItemsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  createItemsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreateItemsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  updateOrCreateItemsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getItemParams: t.Object({ ItemID: t.String({ format: 'uuid' }) }),
  getItemQuery: t.Object({ unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getItemHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateItemParams: t.Object({ ItemID: t.String({ format: 'uuid' }) }),
  updateItemQuery: t.Object({ unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  updateItemHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteItemParams: t.Object({ ItemID: t.String({ format: 'uuid' }) }),
  deleteItemHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getItemHistoryParams: t.Object({ ItemID: t.String({ format: 'uuid' }) }),
  getItemHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createItemHistoryParams: t.Object({ ItemID: t.String({ format: 'uuid' }) }),
  createItemHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
