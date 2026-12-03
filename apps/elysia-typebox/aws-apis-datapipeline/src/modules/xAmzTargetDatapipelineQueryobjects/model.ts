import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDatapipelineQueryobjectsModel = {
  QueryObjectsQuery: t.Object({ limit: t.Optional(t.String()), marker: t.Optional(t.String()) }),
  QueryObjectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DataPipeline.QueryObjects'),
  }),
} as const

export type XAmzTargetDatapipelineQueryobjectsModel = {
  [k in keyof typeof XAmzTargetDatapipelineQueryobjectsModel]: UnwrapSchema<
    (typeof XAmzTargetDatapipelineQueryobjectsModel)[k]
  >
}
