import { t, type UnwrapSchema } from 'elysia'
import { DriverSchema } from '../../components/schemas'

export const DriversModel = {
  getDriversQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    refresh: t.Optional(t.Boolean()),
  }),
  getDriversResponse200: t.Array(DriverSchema),
  putDriversByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteDriversByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type DriversModel = {
  [k in keyof typeof DriversModel]: UnwrapSchema<(typeof DriversModel)[k]>
}
