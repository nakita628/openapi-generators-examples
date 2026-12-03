import { t, type UnwrapSchema } from 'elysia'

export const MerchantModel = {
  merchantStatusGetParams: t.Object({ merchant_id: t.String({ pattern: '^\\d+$' }) }),
} as const

export type MerchantModel = {
  [k in keyof typeof MerchantModel]: UnwrapSchema<(typeof MerchantModel)[k]>
}
