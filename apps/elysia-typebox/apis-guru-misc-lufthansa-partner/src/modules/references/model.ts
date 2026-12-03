import { t, type UnwrapSchema } from 'elysia'

export const ReferencesModel = {
  SeatDetailsParams: t.Object({ aircraftCode: t.String(), cabinCode: t.String({ default: 'C' }) }),
  SeatDetailsQuery: t.Object({ lang: t.Optional(t.String()) }),
  SeatDetailsHeaders: t.Object({ accept: t.String() }),
  SeatDetailsResponse200: t.String(),
} as const

export type ReferencesModel = {
  [k in keyof typeof ReferencesModel]: UnwrapSchema<(typeof ReferencesModel)[k]>
}
