import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreduceListbootstrapactionsModel = {
  ListBootstrapActionsQuery: t.Object({ Marker: t.Optional(t.String()) }),
  ListBootstrapActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.ListBootstrapActions'),
  }),
} as const

export type XAmzTargetElasticmapreduceListbootstrapactionsModel = {
  [k in keyof typeof XAmzTargetElasticmapreduceListbootstrapactionsModel]: UnwrapSchema<
    (typeof XAmzTargetElasticmapreduceListbootstrapactionsModel)[k]
  >
}
