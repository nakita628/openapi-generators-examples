import { t, type UnwrapSchema } from 'elysia'

export const MetadataQueryIndicesModel = {
  get_metadata_query_indicesQuery: t.Object({
    scope: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
} as const

export type MetadataQueryIndicesModel = {
  [k in keyof typeof MetadataQueryIndicesModel]: UnwrapSchema<(typeof MetadataQueryIndicesModel)[k]>
}
