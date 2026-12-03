import { t, type UnwrapSchema } from 'elysia'

export const MultipleTypesMultipleExamplesModel = {
  postMultipleTypesMultipleExamplesBody: t.Object({
    'string (format: date)': t.Optional(t.Date()),
    'string (format: date-time)': t.Optional(t.Date()),
    'string (format: string)': t.Optional(t.String()),
  }),
} as const

export type MultipleTypesMultipleExamplesModel = {
  [k in keyof typeof MultipleTypesMultipleExamplesModel]: UnwrapSchema<
    (typeof MultipleTypesMultipleExamplesModel)[k]
  >
}
