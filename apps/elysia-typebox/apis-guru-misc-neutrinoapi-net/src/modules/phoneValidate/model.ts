import { t, type UnwrapSchema } from 'elysia'

export const PhoneValidateModel = {
  PhoneValidateQuery: t.Object({
    number: t.String(),
    'country-code': t.Optional(t.String()),
    ip: t.Optional(t.String()),
  }),
} as const

export type PhoneValidateModel = {
  [k in keyof typeof PhoneValidateModel]: UnwrapSchema<(typeof PhoneValidateModel)[k]>
}
