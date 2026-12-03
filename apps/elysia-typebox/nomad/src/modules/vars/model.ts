import { t, type UnwrapSchema } from 'elysia'
import { VariableMetadataSchema } from '../../components/schemas'

export const VarsModel = {
  GetVariablesListRequestQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetVariablesListRequestHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetVariablesListRequestResponse200: t.Array(VariableMetadataSchema),
} as const

export type VarsModel = { [k in keyof typeof VarsModel]: UnwrapSchema<(typeof VarsModel)[k]> }
