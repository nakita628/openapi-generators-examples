import { t, type UnwrapSchema } from 'elysia'

export const BlocklistsModel = {
  GetBlockListParams: t.Object({
    name: t.String({ title: 'Name', description: 'Block list name', writeOnly: true }),
  }),
  UpdateBlockListParams: t.Object({ name: t.String({ writeOnly: true }) }),
  DeleteBlockListParams: t.Object({
    name: t.String({ title: 'Name', description: 'Block list name', writeOnly: true }),
  }),
} as const

export type BlocklistsModel = {
  [k in keyof typeof BlocklistsModel]: UnwrapSchema<(typeof BlocklistsModel)[k]>
}
