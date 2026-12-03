import { t, type UnwrapSchema } from 'elysia'
import { MaintenanceSchema } from '../../components/schemas'

export const MaintenanceModel = {
  getMaintenanceQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    refresh: t.Optional(t.Boolean()),
  }),
  getMaintenanceResponse200: t.Array(MaintenanceSchema),
  putMaintenanceByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteMaintenanceByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type MaintenanceModel = {
  [k in keyof typeof MaintenanceModel]: UnwrapSchema<(typeof MaintenanceModel)[k]>
}
