import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodestar20170419CreateprojectModel = {
  CreateProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodeStar_20170419.CreateProject'),
  }),
} as const

export type XAmzTargetCodestar20170419CreateprojectModel = {
  [k in keyof typeof XAmzTargetCodestar20170419CreateprojectModel]: UnwrapSchema<
    (typeof XAmzTargetCodestar20170419CreateprojectModel)[k]
  >
}
