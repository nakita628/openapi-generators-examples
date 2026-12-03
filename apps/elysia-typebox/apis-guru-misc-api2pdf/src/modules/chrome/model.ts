import { t, type UnwrapSchema } from 'elysia'

export const ChromeModel = {
  chromeFromUrlGETQuery: t.Object({ url: t.String(), output: t.Optional(t.String()) }),
} as const

export type ChromeModel = { [k in keyof typeof ChromeModel]: UnwrapSchema<(typeof ChromeModel)[k]> }
