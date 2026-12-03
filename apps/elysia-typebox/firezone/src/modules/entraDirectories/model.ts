import { t, type UnwrapSchema } from 'elysia'

export const EntraDirectoriesModel = {
  PortalAPIEntraDirectoryControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  PortalAPIEntraDirectoryControllerShowParams: t.Object({ id: t.String() }),
} as const

export type EntraDirectoriesModel = {
  [k in keyof typeof EntraDirectoriesModel]: UnwrapSchema<(typeof EntraDirectoriesModel)[k]>
}
