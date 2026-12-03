import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreduceListinstancesModel = {
  ListInstancesQuery: t.Object({ Marker: t.Optional(t.String()) }),
  ListInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.ListInstances'),
  }),
} as const

export type XAmzTargetElasticmapreduceListinstancesModel = {
  [k in keyof typeof XAmzTargetElasticmapreduceListinstancesModel]: UnwrapSchema<
    (typeof XAmzTargetElasticmapreduceListinstancesModel)[k]
  >
}
