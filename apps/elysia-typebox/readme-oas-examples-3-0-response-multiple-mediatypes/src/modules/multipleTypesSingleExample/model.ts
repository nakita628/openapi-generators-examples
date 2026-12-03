import { t, type UnwrapSchema } from 'elysia'

export const MultipleTypesSingleExampleModel = {
  postMultipleTypesSingleExampleBody: t.Object({
    'string (format: date)': t.Optional(t.Date()),
    'string (format: date-time)': t.Optional(t.Date()),
    'string (format: string)': t.Optional(t.String()),
  }),
} as const

export type MultipleTypesSingleExampleModel = {
  [k in keyof typeof MultipleTypesSingleExampleModel]: UnwrapSchema<
    (typeof MultipleTypesSingleExampleModel)[k]
  >
}
