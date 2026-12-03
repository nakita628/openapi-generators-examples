import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetMacieserviceLists3resourcesModel = {
  ListS3ResourcesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListS3ResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('MacieService.ListS3Resources'),
  }),
} as const

export type XAmzTargetMacieserviceLists3resourcesModel = {
  [k in keyof typeof XAmzTargetMacieserviceLists3resourcesModel]: UnwrapSchema<
    (typeof XAmzTargetMacieserviceLists3resourcesModel)[k]
  >
}
