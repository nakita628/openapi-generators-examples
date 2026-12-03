import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsproton20200720CreaterepositoryModel = {
  CreateRepositoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AwsProton20200720.CreateRepository'),
  }),
} as const

export type XAmzTargetAwsproton20200720CreaterepositoryModel = {
  [k in keyof typeof XAmzTargetAwsproton20200720CreaterepositoryModel]: UnwrapSchema<
    (typeof XAmzTargetAwsproton20200720CreaterepositoryModel)[k]
  >
}
