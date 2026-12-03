import { t, type UnwrapSchema } from 'elysia'

export const DeleteimageImagebuildversionarnModel = {
  DeleteImageQuery: t.Object({
    imageBuildVersionArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
    }),
  }),
  DeleteImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeleteimageImagebuildversionarnModel = {
  [k in keyof typeof DeleteimageImagebuildversionarnModel]: UnwrapSchema<
    (typeof DeleteimageImagebuildversionarnModel)[k]
  >
}
