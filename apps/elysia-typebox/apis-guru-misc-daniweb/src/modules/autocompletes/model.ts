import { t, type UnwrapSchema } from 'elysia'

export const AutocompletesModel = {
  getAutocompletesQuery: t.Object({ query: t.Optional(t.String()) }),
} as const

export type AutocompletesModel = {
  [k in keyof typeof AutocompletesModel]: UnwrapSchema<(typeof AutocompletesModel)[k]>
}
