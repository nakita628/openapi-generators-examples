import { t, type UnwrapSchema } from 'elysia'

export const ResponsivityModel = {
  getResponsivityQuery: t.Object({
    period: t.Optional(t.UnionEnum(['monthly', 'weekly'], { default: 'monthly' })),
  }),
  getUserResponsivityParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getUserResponsivityQuery: t.Object({
    period: t.Optional(t.UnionEnum(['monthly', 'weekly'], { default: 'monthly' })),
  }),
} as const

export type ResponsivityModel = {
  [k in keyof typeof ResponsivityModel]: UnwrapSchema<(typeof ResponsivityModel)[k]>
}
