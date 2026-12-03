import { t, type UnwrapSchema } from 'elysia'

export const ImporterrorsModel = {
  get_import_errorsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
  }),
  get_import_errorParams: t.Object({ import_error_id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type ImporterrorsModel = {
  [k in keyof typeof ImporterrorsModel]: UnwrapSchema<(typeof ImporterrorsModel)[k]>
}
