import { t, type UnwrapSchema } from 'elysia'

export const SksClusterVersionModel = {
  listSksClusterVersionsQuery: t.Object({ 'include-deprecated': t.Optional(t.String()) }),
  listSksClusterVersionsResponse200: t.Object({
    'sks-cluster-versions': t.Optional(t.Array(t.String())),
  }),
} as const

export type SksClusterVersionModel = {
  [k in keyof typeof SksClusterVersionModel]: UnwrapSchema<(typeof SksClusterVersionModel)[k]>
}
