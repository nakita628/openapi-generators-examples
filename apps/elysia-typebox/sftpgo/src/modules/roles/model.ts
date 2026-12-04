import { t, type UnwrapSchema } from 'elysia'
import { RoleSchema } from '../../components/schemas'

export const RolesModel = {
  get_rolesQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_rolesResponse200: t.Array(RoleSchema),
  get_role_by_nameParams: t.Object({ name: t.String() }),
  update_roleParams: t.Object({ name: t.String() }),
  delete_roleParams: t.Object({ name: t.String() }),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
