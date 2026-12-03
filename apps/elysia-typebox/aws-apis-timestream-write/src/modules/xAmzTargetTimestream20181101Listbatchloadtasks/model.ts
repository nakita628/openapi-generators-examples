import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTimestream20181101ListbatchloadtasksModel = {
  ListBatchLoadTasksQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBatchLoadTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Timestream_20181101.ListBatchLoadTasks'),
  }),
} as const

export type XAmzTargetTimestream20181101ListbatchloadtasksModel = {
  [k in keyof typeof XAmzTargetTimestream20181101ListbatchloadtasksModel]: UnwrapSchema<
    (typeof XAmzTargetTimestream20181101ListbatchloadtasksModel)[k]
  >
}
