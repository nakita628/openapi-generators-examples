import { t, type UnwrapSchema } from 'elysia'

export const ExplorerModel = {
  get_explorerQuery: t.Object({ sql: t.Optional(t.String()) }),
} as const

export type ExplorerModel = {
  [k in keyof typeof ExplorerModel]: UnwrapSchema<(typeof ExplorerModel)[k]>
}
