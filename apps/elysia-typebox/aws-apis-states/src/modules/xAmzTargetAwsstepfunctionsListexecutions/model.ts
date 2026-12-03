import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsstepfunctionsListexecutionsModel = {
  ListExecutionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSStepFunctions.ListExecutions'),
  }),
} as const

export type XAmzTargetAwsstepfunctionsListexecutionsModel = {
  [k in keyof typeof XAmzTargetAwsstepfunctionsListexecutionsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsstepfunctionsListexecutionsModel)[k]
  >
}
