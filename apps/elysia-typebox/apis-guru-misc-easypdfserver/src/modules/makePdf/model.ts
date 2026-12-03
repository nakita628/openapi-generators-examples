import { t, type UnwrapSchema } from 'elysia'

export const MakePdfModel = {
  postMakePdfBody: t.Object({
    html: t.Optional(t.String()),
    key: t.String(),
    url: t.Optional(t.String()),
  }),
} as const

export type MakePdfModel = {
  [k in keyof typeof MakePdfModel]: UnwrapSchema<(typeof MakePdfModel)[k]>
}
