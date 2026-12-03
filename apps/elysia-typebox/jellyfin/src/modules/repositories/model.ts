import { t, type UnwrapSchema } from 'elysia'
import { RepositoryInfoSchema } from '../../components/schemas'

export const RepositoriesModel = {
  GetRepositoriesResponse200: t.Array(RepositoryInfoSchema),
  SetRepositoriesBody: t.Array(RepositoryInfoSchema),
} as const

export type RepositoriesModel = {
  [k in keyof typeof RepositoriesModel]: UnwrapSchema<(typeof RepositoriesModel)[k]>
}
