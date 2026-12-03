import { t, type UnwrapSchema } from 'elysia'

export const VrfsModel = {
  findVrfByIdParams: t.Object({ vrf_id: t.String({ format: 'uuid' }) }),
  findVrfByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateVrfParams: t.Object({ vrf_id: t.String({ format: 'uuid' }) }),
  updateVrfQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteVrfParams: t.Object({ vrf_id: t.String({ format: 'uuid' }) }),
  findVrfIpReservationsParams: t.Object({ vrf_id: t.String({ format: 'uuid' }) }),
  findVrfIpReservationsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findVrfIpReservationParams: t.Object({
    vrf_id: t.String({ format: 'uuid' }),
    id: t.String({ format: 'uuid' }),
  }),
  findVrfIpReservationQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  getVrfRoutesParams: t.Object({ vrf_id: t.String({ format: 'uuid' }) }),
  getVrfRoutesQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  createVrfRouteParams: t.Object({ vrf_id: t.String({ format: 'uuid' }) }),
  createVrfRouteQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type VrfsModel = { [k in keyof typeof VrfsModel]: UnwrapSchema<(typeof VrfsModel)[k]> }
