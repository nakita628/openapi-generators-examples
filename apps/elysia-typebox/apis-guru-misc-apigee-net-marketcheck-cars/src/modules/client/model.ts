import { t, type UnwrapSchema } from 'elysia'

export const ClientModel = {
  getQuery: t.Object({
    api_key: t.Optional(t.String()),
    country: t.UnionEnum(['US', 'CA', 'UK'], { default: undefined }),
  }),
  setQuery: t.Object({
    api_key: t.Optional(t.String()),
    country: t.UnionEnum(['US', 'CA', 'UK'], { default: undefined }),
  }),
  setBody: t.Form({ csvfile: t.File({ description: 'csv file with filters' }) }),
} as const

export type ClientModel = { [k in keyof typeof ClientModel]: UnwrapSchema<(typeof ClientModel)[k]> }
