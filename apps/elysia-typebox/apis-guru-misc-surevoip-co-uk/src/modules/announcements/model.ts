import { t, type UnwrapSchema } from 'elysia'

export const AnnouncementsModel = {
  getAnnouncementsResponse200: t.Unknown(),
  postAnnouncementsBody: t.Form({
    description: t.Optional(t.String()),
    file: t.Optional(t.String()),
  }),
  postAnnouncementsResponse201: t.Object({
    announcement: t.Optional(
      t.Object({
        creation_date: t.Optional(t.String()),
        description: t.Optional(t.String()),
        file_internal: t.Optional(t.String()),
        filename: t.Optional(t.String()),
        id: t.Optional(t.String()),
        size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        src_ip_address: t.Optional(t.String()),
        url: t.Optional(
          t.Object({
            download: t.Optional(t.String()),
            href: t.Optional(t.String()),
            title: t.Optional(t.String()),
          }),
        ),
      }),
    ),
  }),
  postAnnouncementsResponse400: t.Object({
    errors: t.Array(t.Object({ field: t.String(), message: t.Array(t.String()) })),
  }),
  postAnnouncementsResponse403: t.Object({ message: t.Optional(t.String()) }),
  postAnnouncementsResponse500: t.Unknown(),
} as const

export type AnnouncementsModel = {
  [k in keyof typeof AnnouncementsModel]: UnwrapSchema<(typeof AnnouncementsModel)[k]>
}
