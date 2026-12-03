import { t, type UnwrapSchema } from 'elysia'

export const SellerStandardsProfileModel = {
  getSellerStandardsProfileParams: t.Object({ cycle: t.String(), program: t.String() }),
} as const

export type SellerStandardsProfileModel = {
  [k in keyof typeof SellerStandardsProfileModel]: UnwrapSchema<
    (typeof SellerStandardsProfileModel)[k]
  >
}
