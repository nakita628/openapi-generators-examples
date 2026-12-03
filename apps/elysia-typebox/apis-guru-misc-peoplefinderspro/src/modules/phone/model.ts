import { t, type UnwrapSchema } from 'elysia'

export const PhoneModel = {
  postPhoneEnrichHeaders: t.Object({
    'galaxy-ap-name': t.Optional(t.String()),
    'galaxy-ap-password': t.Optional(t.String()),
    'galaxy-search-type': t.Optional(t.String()),
  }),
  postPhoneEnrichBody: t.Object({ Phone: t.Optional(t.String()) }, { example: { Phone: '' } }),
} as const

export type PhoneModel = { [k in keyof typeof PhoneModel]: UnwrapSchema<(typeof PhoneModel)[k]> }
