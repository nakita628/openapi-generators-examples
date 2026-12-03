import { t, type UnwrapSchema } from 'elysia'
import { VendorTagSchema } from '../../components/schemas'

export const UsersModel = {
  getUsersQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
    user_type: t.Optional(t.UnionEnum(['vendor', 'all'], { default: 'all' })),
    search: t.Optional(t.String()),
    email: t.Optional(t.String()),
  }),
  createUserQuery: t.Object({ notify: t.Optional(t.Boolean({ default: 1 })) }),
  getAvailableVendorsQuery: t.Object({ 'with[]': t.Optional(t.Array(t.Literal('user'))) }),
  getFilteredVendorsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
    order: t.Optional(t.String()),
  }),
  getAllVendorTagsResponse200: t.Array(VendorTagSchema),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
