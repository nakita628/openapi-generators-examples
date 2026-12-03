import { t, type UnwrapSchema } from 'elysia'

export const ValidateModel = { validateIBANQuery: t.Object({ iban: t.String() }) } as const

export type ValidateModel = {
  [k in keyof typeof ValidateModel]: UnwrapSchema<(typeof ValidateModel)[k]>
}
