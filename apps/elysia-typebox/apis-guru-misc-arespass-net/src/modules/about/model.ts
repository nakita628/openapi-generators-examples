import { t, type UnwrapSchema } from 'elysia'

export const AboutModel = {
  getAboutQuery: t.Object({ outputFormat: t.Optional(t.String()) }),
} as const

export type AboutModel = { [k in keyof typeof AboutModel]: UnwrapSchema<(typeof AboutModel)[k]> }
