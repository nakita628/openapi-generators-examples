import { t, type UnwrapSchema } from 'elysia'
import {
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPlaceCategorySchema,
  TflApiPresentationEntitiesStopPointSchema,
} from '../../components/schemas'

export const PlaceModel = {
  Place_GetByGeoQuery: t.Object({
    radius: t.Optional(t.Number({ format: 'double' })),
    categories: t.Optional(t.Array(t.String())),
    includeChildren: t.Optional(t.Boolean()),
    type: t.Optional(t.Array(t.String())),
    activeOnly: t.Optional(t.Boolean()),
    numberOfPlacesToReturn: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'placeGeo.swLat': t.Optional(t.Number({ format: 'double' })),
    'placeGeo.swLon': t.Optional(t.Number({ format: 'double' })),
    'placeGeo.neLat': t.Optional(t.Number({ format: 'double' })),
    'placeGeo.neLon': t.Optional(t.Number({ format: 'double' })),
    'placeGeo.lat': t.Optional(t.Number({ format: 'double' })),
    'placeGeo.lon': t.Optional(t.Number({ format: 'double' })),
  }),
  Place_GetByGeoResponse200: t.Array(TflApiPresentationEntitiesStopPointSchema),
  Place_GetStreetsByPostCodeParams: t.Object({ Postcode: t.String() }),
  Place_GetStreetsByPostCodeQuery: t.Object({
    postcode: t.String(),
    'postcodeInput.postcode': t.Optional(
      t.String({
        pattern:
          '^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$',
      }),
    ),
  }),
  Place_MetaCategoriesResponse200: t.Array(TflApiPresentationEntitiesPlaceCategorySchema),
  Place_MetaPlaceTypesResponse200: t.Array(TflApiPresentationEntitiesPlaceCategorySchema),
  Place_SearchQuery: t.Object({ name: t.String(), types: t.Optional(t.Array(t.String())) }),
  Place_SearchResponse200: t.Array(TflApiPresentationEntitiesPlaceSchema),
  Place_GetByTypeParams: t.Object({ types: t.Array(t.String()) }),
  Place_GetByTypeQuery: t.Object({ activeOnly: t.Optional(t.Boolean()) }),
  Place_GetByTypeResponse200: t.Array(TflApiPresentationEntitiesPlaceSchema),
  Place_GetParams: t.Object({ type: t.String() }),
  Place_GetQuery: t.Object({ includeChildren: t.Optional(t.Boolean()) }),
  Place_GetResponse200: t.Array(TflApiPresentationEntitiesPlaceSchema),
  Place_GetAtParams: t.Object({ type: t.Array(t.String()), Lat: t.String(), Lon: t.String() }),
  Place_GetAtQuery: t.Object({
    lat: t.String(),
    lon: t.String(),
    'location.lat': t.Number({ format: 'double' }),
    'location.lon': t.Number({ format: 'double' }),
  }),
  Place_GetOverlayParams: t.Object({
    z: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    type: t.Array(t.String()),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Lat: t.String(),
    Lon: t.String(),
  }),
  Place_GetOverlayQuery: t.Object({
    lat: t.String(),
    lon: t.String(),
    'location.lat': t.Number({ format: 'double' }),
    'location.lon': t.Number({ format: 'double' }),
  }),
} as const

export type PlaceModel = { [k in keyof typeof PlaceModel]: UnwrapSchema<(typeof PlaceModel)[k]> }
