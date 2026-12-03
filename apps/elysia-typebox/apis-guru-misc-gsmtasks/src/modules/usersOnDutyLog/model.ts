import { t, type UnwrapSchema } from 'elysia'

export const UsersOnDutyLogModel = {
  users_on_duty_log_listQuery: t.Object({
    account: t.Optional(t.String()),
    account_role: t.Optional(t.String()),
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
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    mode: t.Optional(t.UnionEnum(['online', 'offline'], { default: undefined })),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.UnionEnum(['on_duty', 'off_duty'], { default: undefined })),
    timestamp__date: t.Optional(t.Date()),
    timestamp__date_or_isnull: t.Optional(t.Date()),
    timestamp__gt: t.Optional(t.String()),
    timestamp__gt_or_isnull: t.Optional(t.String()),
    timestamp__gte: t.Optional(t.String()),
    timestamp__gte_or_isnull: t.Optional(t.String()),
    timestamp__lt: t.Optional(t.String()),
    timestamp__lt_or_isnull: t.Optional(t.String()),
    timestamp__lte: t.Optional(t.String()),
    timestamp__lte_or_isnull: t.Optional(t.String()),
    user: t.Optional(t.String()),
  }),
  users_on_duty_log_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  users_on_duty_log_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_on_duty_log_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type UsersOnDutyLogModel = {
  [k in keyof typeof UsersOnDutyLogModel]: UnwrapSchema<(typeof UsersOnDutyLogModel)[k]>
}
