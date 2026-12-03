import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodebuild20161006ListcuratedenvironmentimagesModel = {
  ListCuratedEnvironmentImagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodeBuild_20161006.ListCuratedEnvironmentImages'),
  }),
} as const

export type XAmzTargetCodebuild20161006ListcuratedenvironmentimagesModel = {
  [k in keyof typeof XAmzTargetCodebuild20161006ListcuratedenvironmentimagesModel]: UnwrapSchema<
    (typeof XAmzTargetCodebuild20161006ListcuratedenvironmentimagesModel)[k]
  >
}
