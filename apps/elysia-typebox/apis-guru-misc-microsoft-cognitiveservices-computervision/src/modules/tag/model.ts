import { t, type UnwrapSchema } from 'elysia'

export const TagModel = {
  TagImageQuery: t.Object({
    language: t.Optional(t.UnionEnum(['en', 'es', 'ja', 'pt', 'zh'], { default: 'en' })),
  }),
} as const

export type TagModel = { [k in keyof typeof TagModel]: UnwrapSchema<(typeof TagModel)[k]> }
