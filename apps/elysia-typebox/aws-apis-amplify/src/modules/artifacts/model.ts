import { t, type UnwrapSchema } from 'elysia'

export const ArtifactsModel = {
  GetArtifactUrlParams: t.Object({
    artifactId: t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 }),
  }),
  GetArtifactUrlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ArtifactsModel = {
  [k in keyof typeof ArtifactsModel]: UnwrapSchema<(typeof ArtifactsModel)[k]>
}
