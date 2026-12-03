import { t, type UnwrapSchema } from 'elysia'

export const ResendPhoneNumberAuthModel = {
  postResend_phone_number_authBody: t.Object({}),
} as const

export type ResendPhoneNumberAuthModel = {
  [k in keyof typeof ResendPhoneNumberAuthModel]: UnwrapSchema<
    (typeof ResendPhoneNumberAuthModel)[k]
  >
}
