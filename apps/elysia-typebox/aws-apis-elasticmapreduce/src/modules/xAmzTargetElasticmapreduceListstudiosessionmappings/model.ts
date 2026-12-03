import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreduceListstudiosessionmappingsModel = {
  ListStudioSessionMappingsQuery: t.Object({ Marker: t.Optional(t.String()) }),
  ListStudioSessionMappingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.ListStudioSessionMappings'),
  }),
} as const

export type XAmzTargetElasticmapreduceListstudiosessionmappingsModel = {
  [k in keyof typeof XAmzTargetElasticmapreduceListstudiosessionmappingsModel]: UnwrapSchema<
    (typeof XAmzTargetElasticmapreduceListstudiosessionmappingsModel)[k]
  >
}
