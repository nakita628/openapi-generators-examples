import { t, type UnwrapSchema } from 'elysia'

export const CompletePhoneNumberAuthModel = {
  postComplete_phone_number_authBody: t.Object({}),
} as const

export type CompletePhoneNumberAuthModel = {
  [k in keyof typeof CompletePhoneNumberAuthModel]: UnwrapSchema<
    (typeof CompletePhoneNumberAuthModel)[k]
  >
}
