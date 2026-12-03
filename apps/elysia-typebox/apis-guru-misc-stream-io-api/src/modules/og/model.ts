import { t, type UnwrapSchema } from 'elysia'

export const OgModel = {
  GetOGQuery: t.Object({
    url: t.Optional(t.String({ title: 'URL', description: 'URL to be scraped', writeOnly: true })),
  }),
} as const

export type OgModel = { [k in keyof typeof OgModel]: UnwrapSchema<(typeof OgModel)[k]> }
