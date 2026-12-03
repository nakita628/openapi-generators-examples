import { t, type UnwrapSchema } from 'elysia'

export const CallPhoneNumberAuthModel = { postCall_phone_number_authBody: t.Object({}) } as const

export type CallPhoneNumberAuthModel = {
  [k in keyof typeof CallPhoneNumberAuthModel]: UnwrapSchema<(typeof CallPhoneNumberAuthModel)[k]>
}
