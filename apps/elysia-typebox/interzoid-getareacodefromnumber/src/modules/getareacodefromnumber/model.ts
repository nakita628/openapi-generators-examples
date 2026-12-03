import { t, type UnwrapSchema } from 'elysia'

export const GetareacodefromnumberModel = {
  getareacodefromnumberQuery: t.Object({ license: t.String(), number: t.String() }),
  getareacodefromnumberResponse200: t.Object({
    Abbreviation: t.Optional(t.String()),
    AreaCode: t.Optional(t.String()),
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Locale: t.Optional(t.String()),
    PrimaryCity: t.Optional(t.String()),
  }),
} as const

export type GetareacodefromnumberModel = {
  [k in keyof typeof GetareacodefromnumberModel]: UnwrapSchema<
    (typeof GetareacodefromnumberModel)[k]
  >
}
