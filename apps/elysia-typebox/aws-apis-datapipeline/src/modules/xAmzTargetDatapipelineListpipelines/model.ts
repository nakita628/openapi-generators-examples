import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDatapipelineListpipelinesModel = {
  ListPipelinesQuery: t.Object({ marker: t.Optional(t.String()) }),
  ListPipelinesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DataPipeline.ListPipelines'),
  }),
} as const

export type XAmzTargetDatapipelineListpipelinesModel = {
  [k in keyof typeof XAmzTargetDatapipelineListpipelinesModel]: UnwrapSchema<
    (typeof XAmzTargetDatapipelineListpipelinesModel)[k]
  >
}
