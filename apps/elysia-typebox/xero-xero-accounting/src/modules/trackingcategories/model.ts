import { t, type UnwrapSchema } from 'elysia'

export const TrackingcategoriesModel = {
  getTrackingCategoriesQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    includeArchived: t.Optional(t.Boolean()),
  }),
  getTrackingCategoriesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createTrackingCategoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getTrackingCategoryParams: t.Object({ TrackingCategoryID: t.String({ format: 'uuid' }) }),
  getTrackingCategoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateTrackingCategoryParams: t.Object({ TrackingCategoryID: t.String({ format: 'uuid' }) }),
  updateTrackingCategoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteTrackingCategoryParams: t.Object({ TrackingCategoryID: t.String({ format: 'uuid' }) }),
  deleteTrackingCategoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createTrackingOptionsParams: t.Object({ TrackingCategoryID: t.String({ format: 'uuid' }) }),
  createTrackingOptionsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateTrackingOptionsParams: t.Object({
    TrackingCategoryID: t.String({ format: 'uuid' }),
    TrackingOptionID: t.String({ format: 'uuid' }),
  }),
  updateTrackingOptionsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteTrackingOptionsParams: t.Object({
    TrackingCategoryID: t.String({ format: 'uuid' }),
    TrackingOptionID: t.String({ format: 'uuid' }),
  }),
  deleteTrackingOptionsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type TrackingcategoriesModel = {
  [k in keyof typeof TrackingcategoriesModel]: UnwrapSchema<(typeof TrackingcategoriesModel)[k]>
}
