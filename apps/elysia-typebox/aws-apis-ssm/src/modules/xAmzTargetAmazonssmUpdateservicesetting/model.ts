import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmUpdateservicesettingModel = {
  UpdateServiceSettingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.UpdateServiceSetting'),
  }),
} as const

export type XAmzTargetAmazonssmUpdateservicesettingModel = {
  [k in keyof typeof XAmzTargetAmazonssmUpdateservicesettingModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmUpdateservicesettingModel)[k]
  >
}
