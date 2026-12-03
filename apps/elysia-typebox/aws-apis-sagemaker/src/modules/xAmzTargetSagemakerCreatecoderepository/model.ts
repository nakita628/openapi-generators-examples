import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerCreatecoderepositoryModel = {
  CreateCodeRepositoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.CreateCodeRepository'),
  }),
} as const

export type XAmzTargetSagemakerCreatecoderepositoryModel = {
  [k in keyof typeof XAmzTargetSagemakerCreatecoderepositoryModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerCreatecoderepositoryModel)[k]
  >
}
