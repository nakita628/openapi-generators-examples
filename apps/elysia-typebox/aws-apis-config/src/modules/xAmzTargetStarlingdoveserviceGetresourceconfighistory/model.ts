import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceGetresourceconfighistoryModel = {
  GetResourceConfigHistoryQuery: t.Object({
    limit: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetResourceConfigHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.GetResourceConfigHistory'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceGetresourceconfighistoryModel = {
  [k in keyof typeof XAmzTargetStarlingdoveserviceGetresourceconfighistoryModel]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceGetresourceconfighistoryModel)[k]
  >
}
