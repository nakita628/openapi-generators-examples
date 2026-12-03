import { t, type UnwrapSchema } from 'elysia'
import { GeofenceSchema } from '../../components/schemas'

export const GeofencesModel = {
  getGeofencesQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    refresh: t.Optional(t.Boolean()),
  }),
  getGeofencesResponse200: t.Array(GeofenceSchema),
  putGeofencesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteGeofencesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type GeofencesModel = {
  [k in keyof typeof GeofencesModel]: UnwrapSchema<(typeof GeofencesModel)[k]>
}
