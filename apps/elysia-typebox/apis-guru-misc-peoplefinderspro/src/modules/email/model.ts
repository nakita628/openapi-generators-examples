import { t, type UnwrapSchema } from 'elysia'

export const EmailModel = {
  postEmailEnrichHeaders: t.Object({
    'galaxy-ap-name': t.Optional(t.String()),
    'galaxy-ap-password': t.Optional(t.String()),
    'galaxy-search-type': t.Optional(t.String()),
  }),
  postEmailEnrichBody: t.Object({ Email: t.Optional(t.String()) }, { example: { Email: '' } }),
} as const

export type EmailModel = { [k in keyof typeof EmailModel]: UnwrapSchema<(typeof EmailModel)[k]> }
