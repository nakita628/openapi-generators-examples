import { t, type UnwrapSchema } from 'elysia'

export const QodModel = {
  getQodQuery: t.Object({
    category: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en' })),
  }),
  getQodCategoriesQuery: t.Object({
    language: t.Optional(t.String({ default: 'en' })),
    detailed: t.Optional(t.Boolean({ format: 'boolean', default: false })),
  }),
} as const

export type QodModel = { [k in keyof typeof QodModel]: UnwrapSchema<(typeof QodModel)[k]> }
