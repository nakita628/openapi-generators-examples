import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreduceListclustersModel = {
  ListClustersQuery: t.Object({ Marker: t.Optional(t.String()) }),
  ListClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.ListClusters'),
  }),
} as const

export type XAmzTargetElasticmapreduceListclustersModel = {
  [k in keyof typeof XAmzTargetElasticmapreduceListclustersModel]: UnwrapSchema<
    (typeof XAmzTargetElasticmapreduceListclustersModel)[k]
  >
}
