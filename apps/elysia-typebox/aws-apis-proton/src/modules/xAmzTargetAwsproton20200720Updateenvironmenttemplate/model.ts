import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsproton20200720UpdateenvironmenttemplateModel = {
  UpdateEnvironmentTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AwsProton20200720.UpdateEnvironmentTemplate'),
  }),
} as const

export type XAmzTargetAwsproton20200720UpdateenvironmenttemplateModel = {
  [k in keyof typeof XAmzTargetAwsproton20200720UpdateenvironmenttemplateModel]: UnwrapSchema<
    (typeof XAmzTargetAwsproton20200720UpdateenvironmenttemplateModel)[k]
  >
}
