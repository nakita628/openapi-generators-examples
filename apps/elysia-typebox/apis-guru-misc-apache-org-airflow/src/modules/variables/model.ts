import { t, type UnwrapSchema } from 'elysia'

export const VariablesModel = {
  get_variablesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
  }),
  get_variableParams: t.Object({ variable_key: t.String() }),
  delete_variableParams: t.Object({ variable_key: t.String() }),
  patch_variableParams: t.Object({ variable_key: t.String() }),
  patch_variableQuery: t.Object({ update_mask: t.Optional(t.Array(t.String())) }),
} as const

export type VariablesModel = {
  [k in keyof typeof VariablesModel]: UnwrapSchema<(typeof VariablesModel)[k]>
}
