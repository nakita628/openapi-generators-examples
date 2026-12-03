import { t, type UnwrapSchema } from 'elysia'
import { EntitySchema, JsonObjectSchema, LocationSchema } from '../../components/schemas'

export const LocationsModel = {
  GetLocationsResponse200: t.Array(t.Object({ data: LocationSchema })),
  CreateLocationQuery: t.Object({
    dryRun: t.Optional(t.String()),
    onConflict: t.Optional(t.UnionEnum(['refresh', 'reject'], { default: undefined })),
  }),
  CreateLocationBody: t.Object({ target: t.String(), type: t.String() }),
  CreateLocationResponse201: t.Object({
    exists: t.Optional(t.Boolean()),
    entities: t.Array(EntitySchema),
    location: LocationSchema,
  }),
  GetLocationsByQueryBody: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    query: t.Optional(JsonObjectSchema),
  }),
  GetLocationParams: t.Object({ id: t.String() }),
  UpdateLocationParams: t.Object({ id: t.String() }),
  DeleteLocationParams: t.Object({ id: t.String() }),
  getLocationByEntityParams: t.Object({
    kind: t.String(),
    namespace: t.String(),
    name: t.String(),
  }),
} as const

export type LocationsModel = {
  [k in keyof typeof LocationsModel]: UnwrapSchema<(typeof LocationsModel)[k]>
}
