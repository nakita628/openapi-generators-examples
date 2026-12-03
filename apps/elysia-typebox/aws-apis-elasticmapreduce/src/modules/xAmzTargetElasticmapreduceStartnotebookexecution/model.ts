import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetElasticmapreduceStartnotebookexecutionModel = {
  StartNotebookExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ElasticMapReduce.StartNotebookExecution'),
  }),
} as const

export type XAmzTargetElasticmapreduceStartnotebookexecutionModel = {
  [k in keyof typeof XAmzTargetElasticmapreduceStartnotebookexecutionModel]: UnwrapSchema<
    (typeof XAmzTargetElasticmapreduceStartnotebookexecutionModel)[k]
  >
}
