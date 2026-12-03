import { t, type UnwrapSchema } from 'elysia'

export const RepositoriesModel = {
  repoGetByIDParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
} as const

export type RepositoriesModel = {
  [k in keyof typeof RepositoriesModel]: UnwrapSchema<(typeof RepositoriesModel)[k]>
}
