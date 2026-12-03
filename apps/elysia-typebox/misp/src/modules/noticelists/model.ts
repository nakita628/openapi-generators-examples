import { t, type UnwrapSchema } from 'elysia'
import { NoticelistSchema } from '../../components/schemas'

export const NoticelistsModel = {
  getNoticelistsResponse200: t.Array(t.Object({ Noticelist: t.Optional(NoticelistSchema) })),
  getNoticelistByIdParams: t.Object({
    noticelistId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' }),
  }),
  getNoticelistByIdResponse200: t.Object({ Noticelist: t.Optional(NoticelistSchema) }),
  toggleEnableNoticelistParams: t.Object({
    noticelistId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' }),
  }),
  toggleEnableNoticelistResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Noticelist enabled.' })),
    message: t.Optional(t.String({ example: 'Noticelist enabled.' })),
    url: t.Optional(t.String({ example: '/noticelists/toggleEnable/1' })),
  }),
  updateNoticelistsResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Successfully updated 1 noticelists.' })),
    message: t.Optional(t.String({ example: 'Successfully updated 1 noticelists.' })),
    url: t.Optional(t.String({ example: '/noticelists/update' })),
  }),
} as const

export type NoticelistsModel = {
  [k in keyof typeof NoticelistsModel]: UnwrapSchema<(typeof NoticelistsModel)[k]>
}
