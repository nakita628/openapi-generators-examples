import { t, type UnwrapSchema } from 'elysia'

export const RepositoriesModel = {
  add_repositoryQuery: t.Object({
    repository: t.String(),
    autosubscribe: t.Optional(t.Boolean()),
    dryrun: t.Optional(t.Boolean()),
  }),
  add_repositoryHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
} as const

export type RepositoriesModel = {
  [k in keyof typeof RepositoriesModel]: UnwrapSchema<(typeof RepositoriesModel)[k]>
}
