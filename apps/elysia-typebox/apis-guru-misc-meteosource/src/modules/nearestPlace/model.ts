import { t, type UnwrapSchema } from 'elysia'

export const NearestPlaceModel = {
  nearest_place_nearest_place_getQuery: t.Object({
    lat: t.String({
      title: 'Lat',
      description: 'Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4',
    }),
    lon: t.String({
      title: 'Lon',
      description: 'Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4',
    }),
    language: t.Optional(
      t.UnionEnum(['cs', 'en', 'de', 'es', 'fr', 'pl', 'pt'], {
        title: 'Language',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    key: t.Optional(
      t.String({
        title: 'Key',
        description:
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      }),
    ),
  }),
} as const

export type NearestPlaceModel = {
  [k in keyof typeof NearestPlaceModel]: UnwrapSchema<(typeof NearestPlaceModel)[k]>
}
