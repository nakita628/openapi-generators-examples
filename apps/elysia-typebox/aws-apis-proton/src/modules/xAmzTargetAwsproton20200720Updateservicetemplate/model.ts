import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsproton20200720UpdateservicetemplateModel = {
  UpdateServiceTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AwsProton20200720.UpdateServiceTemplate'),
  }),
} as const

export type XAmzTargetAwsproton20200720UpdateservicetemplateModel = {
  [k in keyof typeof XAmzTargetAwsproton20200720UpdateservicetemplateModel]: UnwrapSchema<
    (typeof XAmzTargetAwsproton20200720UpdateservicetemplateModel)[k]
  >
}
