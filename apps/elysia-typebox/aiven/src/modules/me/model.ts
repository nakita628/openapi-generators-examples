import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  UserAuthenticationMethodDeleteParams: t.Object({ user_authentication_method_id: t.String() }),
  ValidateReferralCodeParams: t.Object({ referral_code: t.String() }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
