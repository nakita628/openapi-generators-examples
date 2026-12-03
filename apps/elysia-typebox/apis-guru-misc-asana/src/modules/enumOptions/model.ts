import { t, type UnwrapSchema } from 'elysia'
import { EnumOptionSchema, EnumOptionRequestSchema } from '../../components/schemas'

export const EnumOptionsModel = {
  updateEnumOptionParams: t.Object({ enum_option_gid: t.String() }),
  updateEnumOptionQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updateEnumOptionBody: t.Object({ data: t.Optional(EnumOptionRequestSchema) }),
  updateEnumOptionResponse200: t.Object({ data: t.Optional(EnumOptionSchema) }),
} as const

export type EnumOptionsModel = {
  [k in keyof typeof EnumOptionsModel]: UnwrapSchema<(typeof EnumOptionsModel)[k]>
}
