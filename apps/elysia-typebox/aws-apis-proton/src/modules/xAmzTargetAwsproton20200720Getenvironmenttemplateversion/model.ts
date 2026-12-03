import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsproton20200720GetenvironmenttemplateversionModel = {
  GetEnvironmentTemplateVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AwsProton20200720.GetEnvironmentTemplateVersion'),
  }),
} as const

export type XAmzTargetAwsproton20200720GetenvironmenttemplateversionModel = {
  [k in keyof typeof XAmzTargetAwsproton20200720GetenvironmenttemplateversionModel]: UnwrapSchema<
    (typeof XAmzTargetAwsproton20200720GetenvironmenttemplateversionModel)[k]
  >
}
