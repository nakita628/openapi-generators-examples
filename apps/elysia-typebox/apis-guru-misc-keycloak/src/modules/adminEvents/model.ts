import { t, type UnwrapSchema } from 'elysia'
import { AdminEventRepresentationSchema } from '../../components/schemas'

export const AdminEventsModel = {
  getByRealmAdminEventsParams: t.Object({ realm: t.String() }),
  getByRealmAdminEventsQuery: t.Object({
    authClient: t.Optional(t.String()),
    authIpAddress: t.Optional(t.String()),
    authRealm: t.Optional(t.String()),
    authUser: t.Optional(t.String()),
    dateFrom: t.Optional(t.String()),
    dateTo: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    operationTypes: t.Optional(t.Array(t.String())),
    resourcePath: t.Optional(t.String()),
    resourceTypes: t.Optional(t.Array(t.String())),
  }),
  getByRealmAdminEventsResponse2XX: t.Array(AdminEventRepresentationSchema),
  deleteByRealmAdminEventsParams: t.Object({ realm: t.String() }),
} as const

export type AdminEventsModel = {
  [k in keyof typeof AdminEventsModel]: UnwrapSchema<(typeof AdminEventsModel)[k]>
}
