import { t, type UnwrapSchema } from 'elysia'

export const ValidateBasicModel = {
  validateIBANBasicQuery: t.Object({ iban: t.String() }),
} as const

export type ValidateBasicModel = {
  [k in keyof typeof ValidateBasicModel]: UnwrapSchema<(typeof ValidateBasicModel)[k]>
}
