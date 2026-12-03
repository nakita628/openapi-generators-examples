import { t, type UnwrapSchema } from 'elysia'

export const HardwareReservationsModel = {
  findHardwareReservationByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findHardwareReservationByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  activateHardwareReservationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  activateHardwareReservationQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  moveHardwareReservationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  moveHardwareReservationQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type HardwareReservationsModel = {
  [k in keyof typeof HardwareReservationsModel]: UnwrapSchema<(typeof HardwareReservationsModel)[k]>
}
