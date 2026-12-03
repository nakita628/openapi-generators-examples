import { t, type UnwrapSchema } from 'elysia'

export const StartPhoneNumberAuthModel = { postStart_phone_number_authBody: t.Object({}) } as const

export type StartPhoneNumberAuthModel = {
  [k in keyof typeof StartPhoneNumberAuthModel]: UnwrapSchema<(typeof StartPhoneNumberAuthModel)[k]>
}
