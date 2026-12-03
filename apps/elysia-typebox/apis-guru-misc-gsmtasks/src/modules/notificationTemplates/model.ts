import { t, type UnwrapSchema } from 'elysia'

export const NotificationTemplatesModel = {
  notification_templates_listQuery: t.Object({
    account: t.Optional(t.String()),
    created_at__date: t.Optional(t.Date()),
    created_at__date_or_isnull: t.Optional(t.Date()),
    created_at__gt: t.Optional(t.String()),
    created_at__gt_or_isnull: t.Optional(t.String()),
    created_at__gte: t.Optional(t.String()),
    created_at__gte_or_isnull: t.Optional(t.String()),
    created_at__lt: t.Optional(t.String()),
    created_at__lt_or_isnull: t.Optional(t.String()),
    created_at__lte: t.Optional(t.String()),
    created_at__lte_or_isnull: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    event: t.Optional(
      t.UnionEnum(
        [
          'create',
          'assign',
          'unassign',
          'reject',
          'accept',
          'unaccept',
          'transit',
          'activate',
          'complete',
          'fail',
          'cancel',
          'assignee_near',
          'assignee_away',
          'updated',
        ],
        { default: undefined },
      ),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    is_active: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    recipient: t.Optional(
      t.UnionEnum(['account', 'assignee', 'orderer', 'contact', 'client'], { default: undefined }),
    ),
    search: t.Optional(t.String()),
    updated_at__date: t.Optional(t.Date()),
    updated_at__date_or_isnull: t.Optional(t.Date()),
    updated_at__gt: t.Optional(t.String()),
    updated_at__gt_or_isnull: t.Optional(t.String()),
    updated_at__gte: t.Optional(t.String()),
    updated_at__gte_or_isnull: t.Optional(t.String()),
    updated_at__lt: t.Optional(t.String()),
    updated_at__lt_or_isnull: t.Optional(t.String()),
    updated_at__lte: t.Optional(t.String()),
    updated_at__lte_or_isnull: t.Optional(t.String()),
    via_app: t.Optional(t.String()),
    via_email: t.Optional(t.String()),
    via_sms: t.Optional(t.String()),
  }),
  notification_templates_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  notification_templates_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  notification_templates_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  notification_templates_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  notification_templates_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  notification_templates_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  notification_templates_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  notification_templates_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  notification_templates_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  notification_templates_render_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  notification_templates_render_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type NotificationTemplatesModel = {
  [k in keyof typeof NotificationTemplatesModel]: UnwrapSchema<
    (typeof NotificationTemplatesModel)[k]
  >
}
