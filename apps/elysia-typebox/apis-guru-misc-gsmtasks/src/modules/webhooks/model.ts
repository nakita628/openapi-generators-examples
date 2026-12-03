import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  webhooks_listQuery: t.Object({
    account: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    document_events: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    review_events: t.Optional(t.String()),
    search: t.Optional(t.String()),
    signature_events: t.Optional(t.String()),
    state: t.Optional(t.UnionEnum(['inactive', 'active', 'disabled'], { default: undefined })),
    task_events: t.Optional(t.String()),
    version: t.Optional(t.String()),
  }),
  webhooks_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  webhooks_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  webhooks_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  webhooks_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  webhooks_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  webhooks_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  webhooks_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  webhooks_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  webhooks_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  webhooks_active_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  webhooks_active_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  webhooks_inactive_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  webhooks_inactive_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
