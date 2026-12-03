import { t, type UnwrapSchema } from 'elysia'

export const NoticesModel = {
  get_notices_notices_getQuery: t.Object({
    include_hidden: t.Optional(t.Boolean({ title: 'Include Hidden', default: false })),
  }),
  get_notices_notices_getResponse200: t.Unknown(),
  get_notice_stats_notices_stats_getResponse200: t.Unknown(),
  get_muted_checks_notices_muted_checks_getResponse200: t.Unknown(),
  unhide_all_notices_notices_hidden_deleteResponse200: t.Unknown(),
  acknowledge_notice_notices__notice_id__acknowledge_postParams: t.Object({
    notice_id: t.String({ title: 'Notice Id' }),
  }),
  acknowledge_notice_notices__notice_id__acknowledge_postResponse200: t.Unknown(),
  mute_notice_notices__notice_id__mute_postParams: t.Object({
    notice_id: t.String({ title: 'Notice Id' }),
  }),
  mute_notice_notices__notice_id__mute_postResponse200: t.Unknown(),
  unhide_notice_notices__notice_id__hidden_deleteParams: t.Object({
    notice_id: t.String({ title: 'Notice Id' }),
  }),
  unhide_notice_notices__notice_id__hidden_deleteResponse200: t.Unknown(),
} as const

export type NoticesModel = {
  [k in keyof typeof NoticesModel]: UnwrapSchema<(typeof NoticesModel)[k]>
}
