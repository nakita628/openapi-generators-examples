import { t, type UnwrapSchema } from 'elysia'

export const OktaDirectoriesModel = {
  PortalAPIOktaDirectoryControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIOktaDirectoryControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
} as const

export type OktaDirectoriesModel = {
  [k in keyof typeof OktaDirectoriesModel]: UnwrapSchema<(typeof OktaDirectoriesModel)[k]>
}
