import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAlexaforbusinessForgetsmarthomeappliancesModel = {
  ForgetSmartHomeAppliancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AlexaForBusiness.ForgetSmartHomeAppliances'),
  }),
} as const

export type XAmzTargetAlexaforbusinessForgetsmarthomeappliancesModel = {
  [k in keyof typeof XAmzTargetAlexaforbusinessForgetsmarthomeappliancesModel]: UnwrapSchema<
    (typeof XAmzTargetAlexaforbusinessForgetsmarthomeappliancesModel)[k]
  >
}
