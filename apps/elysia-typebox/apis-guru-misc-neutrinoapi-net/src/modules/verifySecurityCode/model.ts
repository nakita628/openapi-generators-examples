import { t, type UnwrapSchema } from 'elysia'

export const VerifySecurityCodeModel = {
  VerifySecurityCodeQuery: t.Object({
    'security-code': t.String(),
    'limit-by': t.Optional(t.String()),
  }),
} as const

export type VerifySecurityCodeModel = {
  [k in keyof typeof VerifySecurityCodeModel]: UnwrapSchema<(typeof VerifySecurityCodeModel)[k]>
}
