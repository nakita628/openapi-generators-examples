import { t, type UnwrapSchema } from 'elysia'

export const BasicModel = {
  getNumberInsightBasicParams: t.Object({
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
  }),
  getNumberInsightBasicQuery: t.Object({
    number: t.String({ pattern: '^[0-9-+\\(\\)\\s]*$' }),
    country: t.Optional(t.String({ pattern: '[A-Z]{2}' })),
  }),
} as const

export type BasicModel = { [k in keyof typeof BasicModel]: UnwrapSchema<(typeof BasicModel)[k]> }
