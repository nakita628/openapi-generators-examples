import { t, type UnwrapSchema } from 'elysia'

export const InstitutionsModel = {
  institutions_detailParams: t.Object({ institution_id: t.String() }),
  institutions_node_listParams: t.Object({ institution_id: t.String() }),
  institutions_registration_listParams: t.Object({ institution_id: t.String() }),
  institutions_users_listParams: t.Object({ institution_id: t.String() }),
} as const

export type InstitutionsModel = {
  [k in keyof typeof InstitutionsModel]: UnwrapSchema<(typeof InstitutionsModel)[k]>
}
