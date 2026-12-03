import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDirectoryservice20150416RegistereventtopicModel = {
  RegisterEventTopicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DirectoryService_20150416.RegisterEventTopic'),
  }),
} as const

export type XAmzTargetDirectoryservice20150416RegistereventtopicModel = {
  [k in keyof typeof XAmzTargetDirectoryservice20150416RegistereventtopicModel]: UnwrapSchema<
    (typeof XAmzTargetDirectoryservice20150416RegistereventtopicModel)[k]
  >
}
