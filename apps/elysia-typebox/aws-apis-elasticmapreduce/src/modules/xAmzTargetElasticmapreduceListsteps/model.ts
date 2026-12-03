import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreduceListstepsModel = {
  ListStepsQuery: t.Object({ Marker: t.Optional(t.String()) }),
  ListStepsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.ListSteps'),
  }),
} as const

export type XAmzTargetElasticmapreduceListstepsModel = {
  [k in keyof typeof XAmzTargetElasticmapreduceListstepsModel]: UnwrapSchema<
    (typeof XAmzTargetElasticmapreduceListstepsModel)[k]
  >
}
