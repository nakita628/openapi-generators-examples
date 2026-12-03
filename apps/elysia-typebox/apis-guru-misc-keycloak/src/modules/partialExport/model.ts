import { t, type UnwrapSchema } from 'elysia'

export const PartialExportModel = {
  postByRealmPartialExportParams: t.Object({ realm: t.String() }),
  postByRealmPartialExportQuery: t.Object({
    exportClients: t.Optional(t.Boolean()),
    exportGroupsAndRoles: t.Optional(t.Boolean()),
  }),
} as const

export type PartialExportModel = {
  [k in keyof typeof PartialExportModel]: UnwrapSchema<(typeof PartialExportModel)[k]>
}
