import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  postPathParams: t.Object({ intermediatePath: t.String() }),
  postPathQuery: t.Object({ 'jcr:primaryType': t.String(), ':name': t.String() }),
  getNodeParams: t.Object({ intermediatePath: t.String(), authorizableId: t.String() }),
  postNodeParams: t.Object({ intermediatePath: t.String(), authorizableId: t.String() }),
  postNodeQuery: t.Object({
    ':operation': t.Optional(t.String()),
    deleteAuthorizable: t.Optional(t.String()),
  }),
  postNodeBody: t.Form({ file: t.Optional(t.File()) }),
  deleteNodeParams: t.Object({ intermediatePath: t.String(), authorizableId: t.String() }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
