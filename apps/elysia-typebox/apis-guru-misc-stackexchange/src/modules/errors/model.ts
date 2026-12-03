import { t, type UnwrapSchema } from 'elysia'

export const ErrorsModel = {
  getErrorsQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
  }),
  getErrorsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type ErrorsModel = { [k in keyof typeof ErrorsModel]: UnwrapSchema<(typeof ErrorsModel)[k]> }
