import { t, type UnwrapSchema } from 'elysia'

export const RiddleModel = {
  getRiddleQuery: t.Object({ id: t.Optional(t.String()) }),
  putRiddleQuery: t.Object({ question: t.String(), category: t.String(), answer: t.String() }),
  postRiddleQuery: t.Object({ question: t.String(), category: t.String(), answer: t.String() }),
  deleteRiddleQuery: t.Object({ id: t.String() }),
  getRiddleRandomQuery: t.Object({ category: t.Optional(t.String()) }),
  getRiddleSearchQuery: t.Object({
    query: t.Optional(t.String()),
    category: t.Optional(t.String()),
  }),
} as const

export type RiddleModel = { [k in keyof typeof RiddleModel]: UnwrapSchema<(typeof RiddleModel)[k]> }
