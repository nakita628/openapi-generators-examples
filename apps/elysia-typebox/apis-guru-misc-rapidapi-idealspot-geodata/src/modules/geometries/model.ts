import { t, type UnwrapSchema } from 'elysia'

export const GeometriesModel = {
  FetchGeometriesQuery: t.Object({ 'location[]': t.String() }),
  FetchGeometriesHeaders: t.Object({ 'x-rapidapi-key': t.String(), 'x-rapidapi-host': t.String() }),
  FetchAdministrativeRegionsusingLatLngParams: t.Object({
    latitude: t.Number({ format: 'double' }),
    longitude: t.Number({ format: 'double' }),
  }),
  FetchAdministrativeRegionsusingLatLngHeaders: t.Object({
    'x-rapidapi-key': t.String(),
    'x-rapidapi-host': t.String(),
  }),
} as const

export type GeometriesModel = {
  [k in keyof typeof GeometriesModel]: UnwrapSchema<(typeof GeometriesModel)[k]>
}
