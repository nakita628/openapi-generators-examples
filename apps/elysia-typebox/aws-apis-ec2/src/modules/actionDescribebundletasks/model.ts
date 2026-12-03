import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribebundletasksModel = {
  GET_DescribeBundleTasksQuery: t.Object({
    BundleId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeBundleTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeBundleTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeBundleTasksQuery: t.Object({
    Action: t.Literal('DescribeBundleTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeBundleTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribebundletasksModel = {
  [k in keyof typeof ActionDescribebundletasksModel]: UnwrapSchema<
    (typeof ActionDescribebundletasksModel)[k]
  >
}
