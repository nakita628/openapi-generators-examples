import { t, type UnwrapSchema } from 'elysia'

export const InboxesModel = {
  inboxesListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  inboxesGetParams: t.Object({ inbox_id: t.String() }),
  inboxesRemoveParams: t.Object({ inbox_id: t.String() }),
  inboxesUpdateParams: t.Object({ inbox_id: t.String() }),
  inboxesGetAgentParams: t.Object({ inbox_id: t.String() }),
  inboxesUpdateAgentParams: t.Object({ inbox_id: t.String() }),
  inboxesListLabelsParams: t.Object({ inbox_id: t.String() }),
  inboxesCreateLabelParams: t.Object({ inbox_id: t.String() }),
  inboxesRemoveLabelParams: t.Object({
    inbox_id: t.String(),
    label_id: t.String({ format: 'uuid' }),
  }),
  inboxesUpdateLabelParams: t.Object({
    inbox_id: t.String(),
    label_id: t.String({ format: 'uuid' }),
  }),
  inboxesListThreadsParams: t.Object({ inbox_id: t.String() }),
  inboxesListThreadsQuery: t.Object({
    folders: t.Optional(
      t.Array(t.UnionEnum(['inbox', 'archive', 'spam', 'sent', 'trash'], { default: undefined })),
    ),
    labels: t.Optional(t.Array(t.String({ format: 'uuid' }), { maxItems: 50 })),
    read: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  inboxesSearchThreadsParams: t.Object({ inbox_id: t.String() }),
  inboxesSearchThreadsQuery: t.Object({
    query: t.Optional(t.String({ maxLength: 256 })),
    from: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    to: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    cc: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    bcc: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    has_attachment: t.Optional(t.Boolean()),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    folders: t.Optional(
      t.Array(t.UnionEnum(['inbox', 'archive', 'spam', 'sent', 'trash'], { default: undefined })),
    ),
    labels: t.Optional(t.Array(t.String({ format: 'uuid' }), { maxItems: 50 })),
    read: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  inboxesGetThreadParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
  }),
  inboxesRemoveThreadParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
  }),
  inboxesUpdateThreadParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
  }),
  inboxesSetThreadLabelsParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
  }),
  inboxesAddThreadLabelsParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
  }),
  inboxesRemoveThreadLabelParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
    label_id: t.String({ format: 'uuid' }),
  }),
  inboxesListThreadEmailsParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
  }),
  inboxesListThreadEmailsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  inboxesGetThreadEmailParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
    email_id: t.String({ format: 'uuid' }),
  }),
  inboxesReplyThreadEmailParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
    email_id: t.String({ format: 'uuid' }),
  }),
  inboxesReplyThreadEmailHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 256 })),
  }),
  inboxesForwardThreadEmailParams: t.Object({
    inbox_id: t.String(),
    thread_id: t.String({ format: 'uuid' }),
    email_id: t.String({ format: 'uuid' }),
  }),
  inboxesForwardThreadEmailHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 256 })),
  }),
  inboxesListDraftsParams: t.Object({ inbox_id: t.String() }),
  inboxesListDraftsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  inboxesCreateDraftParams: t.Object({ inbox_id: t.String() }),
  inboxesCreateDraftHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 256 })),
  }),
  inboxesGetDraftParams: t.Object({ inbox_id: t.String(), draft_id: t.String({ format: 'uuid' }) }),
  inboxesRemoveDraftParams: t.Object({
    inbox_id: t.String(),
    draft_id: t.String({ format: 'uuid' }),
  }),
  inboxesUpdateDraftParams: t.Object({
    inbox_id: t.String(),
    draft_id: t.String({ format: 'uuid' }),
  }),
  inboxesSendDraftParams: t.Object({
    inbox_id: t.String(),
    draft_id: t.String({ format: 'uuid' }),
  }),
  inboxesSendDraftHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ minLength: 1, maxLength: 256 })),
  }),
} as const

export type InboxesModel = {
  [k in keyof typeof InboxesModel]: UnwrapSchema<(typeof InboxesModel)[k]>
}
