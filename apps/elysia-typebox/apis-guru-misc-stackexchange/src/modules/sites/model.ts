import { t, type UnwrapSchema } from 'elysia'

export const SitesModel = {
  getSitesQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
  }),
} as const

export type SitesModel = { [k in keyof typeof SitesModel]: UnwrapSchema<(typeof SitesModel)[k]> }
