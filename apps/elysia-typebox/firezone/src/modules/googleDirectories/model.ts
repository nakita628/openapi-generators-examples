import { t, type UnwrapSchema } from 'elysia'

export const GoogleDirectoriesModel = {
  PortalAPIGoogleDirectoryControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  PortalAPIGoogleDirectoryControllerShowParams: t.Object({ id: t.String() }),
} as const

export type GoogleDirectoriesModel = {
  [k in keyof typeof GoogleDirectoriesModel]: UnwrapSchema<(typeof GoogleDirectoriesModel)[k]>
}
