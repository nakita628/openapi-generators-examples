import { t, type UnwrapSchema } from 'elysia'
import { AdminSchema } from '../../components/schemas'

export const AdminsModel = {
  get_adminsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_adminsResponse200: t.Array(AdminSchema),
  get_admin_by_usernameParams: t.Object({ username: t.String() }),
  update_adminParams: t.Object({ username: t.String() }),
  delete_adminParams: t.Object({ username: t.String() }),
  disable_admin_2faParams: t.Object({ username: t.String() }),
  admin_forgot_passwordParams: t.Object({ username: t.String() }),
  admin_reset_passwordParams: t.Object({ username: t.String() }),
  admin_reset_passwordBody: t.Object({
    code: t.Optional(t.String()),
    password: t.Optional(t.String()),
  }),
} as const

export type AdminsModel = { [k in keyof typeof AdminsModel]: UnwrapSchema<(typeof AdminsModel)[k]> }
