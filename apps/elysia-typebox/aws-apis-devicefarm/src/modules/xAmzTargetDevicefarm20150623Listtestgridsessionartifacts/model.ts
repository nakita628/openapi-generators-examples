import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDevicefarm20150623ListtestgridsessionartifactsModel = {
  ListTestGridSessionArtifactsQuery: t.Object({
    maxResult: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListTestGridSessionArtifactsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DeviceFarm_20150623.ListTestGridSessionArtifacts'),
  }),
} as const

export type XAmzTargetDevicefarm20150623ListtestgridsessionartifactsModel = {
  [k in keyof typeof XAmzTargetDevicefarm20150623ListtestgridsessionartifactsModel]: UnwrapSchema<
    (typeof XAmzTargetDevicefarm20150623ListtestgridsessionartifactsModel)[k]
  >
}
