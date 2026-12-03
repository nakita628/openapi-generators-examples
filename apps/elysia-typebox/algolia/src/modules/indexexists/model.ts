import { t, type UnwrapSchema } from 'elysia'

export const IndexexistsModel = {
  indexExistsQuery: t.Object({ indexName: t.String() }),
  indexExistsResponse200: t.Boolean(),
} as const

export type IndexexistsModel = {
  [k in keyof typeof IndexexistsModel]: UnwrapSchema<(typeof IndexexistsModel)[k]>
}
