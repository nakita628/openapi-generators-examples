import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreduceListstudiosModel = {
  ListStudiosQuery: t.Object({ Marker: t.Optional(t.String()) }),
  ListStudiosHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.ListStudios'),
  }),
} as const

export type XAmzTargetElasticmapreduceListstudiosModel = {
  [k in keyof typeof XAmzTargetElasticmapreduceListstudiosModel]: UnwrapSchema<
    (typeof XAmzTargetElasticmapreduceListstudiosModel)[k]
  >
}
