import { t, type UnwrapSchema } from 'elysia'

export const VerificationsModel = {
  listVerificationsParams: t.Object({
    phone_number: t.String({
      example: '+13035551234',
      description: '+E164 formatted phone number.',
    }),
  }),
  verifyVerificationCodeParams: t.Object({
    phone_number: t.String({
      example: '+13035551234',
      description: '+E164 formatted phone number.',
    }),
  }),
  retrieveVerificationParams: t.Object({
    verification_id: t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292' }),
  }),
} as const

export type VerificationsModel = {
  [k in keyof typeof VerificationsModel]: UnwrapSchema<(typeof VerificationsModel)[k]>
}
