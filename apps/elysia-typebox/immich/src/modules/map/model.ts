import { t, type UnwrapSchema } from 'elysia'
import {
  MapMarkerResponseDtoSchema,
  MapReverseGeocodeResponseDtoSchema,
} from '../../components/schemas'

export const MapModel = {
  getMapMarkersQuery: t.Object({
    fileCreatedAfter: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    fileCreatedBefore: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    isArchived: t.Optional(t.Boolean()),
    isFavorite: t.Optional(t.Boolean()),
    withPartners: t.Optional(t.Boolean()),
    withSharedAlbums: t.Optional(t.Boolean()),
  }),
  getMapMarkersResponse200: t.Array(MapMarkerResponseDtoSchema),
  reverseGeocodeQuery: t.Object({
    lat: t.Number({ format: 'double' }),
    lon: t.Number({ format: 'double' }),
  }),
  reverseGeocodeResponse200: t.Array(MapReverseGeocodeResponseDtoSchema),
} as const

export type MapModel = { [k in keyof typeof MapModel]: UnwrapSchema<(typeof MapModel)[k]> }
