import { t, type UnwrapSchema } from 'elysia'

export const FactModel = {
  getFactQuery: t.Object({ id: t.Optional(t.String()) }),
  putFactQuery: t.Object({
    fact: t.String(),
    category: t.String(),
    subcategory: t.String(),
    tags: t.String(),
  }),
  deleteFactQuery: t.Object({ id: t.String() }),
  getFactCategoriesQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  getFactFodQuery: t.Object({ category: t.Optional(t.String()) }),
  getFactNumbersQuery: t.Object({
    number: t.Integer({ format: 'integer', maximum: 9007199254740991 }),
  }),
  getFactOnthisdayBornQuery: t.Object({
    month: t.Optional(t.String()),
    day: t.Optional(t.String()),
  }),
  getFactOnthisdayDiedQuery: t.Object({
    month: t.Optional(t.String()),
    day: t.Optional(t.String()),
  }),
  getFactOnthisdayEventQuery: t.Object({
    month: t.Optional(t.String()),
    day: t.Optional(t.String()),
  }),
  getFactRandomQuery: t.Object({
    category: t.Optional(t.String()),
    subcategory: t.Optional(t.String()),
  }),
  getFactSearchQuery: t.Object({
    query: t.Optional(t.String()),
    category: t.Optional(t.String()),
    subcategory: t.Optional(t.String()),
  }),
} as const

export type FactModel = { [k in keyof typeof FactModel]: UnwrapSchema<(typeof FactModel)[k]> }
