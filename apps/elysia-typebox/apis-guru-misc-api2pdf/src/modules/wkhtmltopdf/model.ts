import { t, type UnwrapSchema } from 'elysia'

export const WkhtmltopdfModel = {
  wkhtmltopdfFromUrlGETQuery: t.Object({ url: t.String(), output: t.Optional(t.String()) }),
} as const

export type WkhtmltopdfModel = {
  [k in keyof typeof WkhtmltopdfModel]: UnwrapSchema<(typeof WkhtmltopdfModel)[k]>
}
