import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesPlaceCategorySchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesStopPointSchema,
} from '../components'

const t = initTRPC.create()

export const PlaceRouter = t.router({
  getPlace: t.procedure
    .input(
      type({
        'radius?': 'number',
        'categories?': 'string[]',
        'includeChildren?': 'boolean',
        'type?': 'string[]',
        'activeOnly?': 'boolean',
        'numberOfPlacesToReturn?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'placeGeo.swLat?': 'number',
        'placeGeo.swLon?': 'number',
        'placeGeo.neLat?': 'number',
        'placeGeo.neLon?': 'number',
        'placeGeo.lat?': 'number',
        'placeGeo.lon?': 'number',
      }),
    )
    .output(type(TflApiPresentationEntitiesStopPointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceAddressStreetsPostcode: t.procedure
    .input(
      type({
        postcode: 'string',
        'postcodeInput.postcode?': type('string').and(
          /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
        ),
        Postcode: 'string',
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceMetaCategories: t.procedure
    .output(type(TflApiPresentationEntitiesPlaceCategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceMetaPlaceTypes: t.procedure
    .output(type(TflApiPresentationEntitiesPlaceCategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceSearch: t.procedure
    .input(type({ name: 'string', 'types?': 'string[]' }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeTypes: t.procedure
    .input(type({ types: 'string[]', 'activeOnly?': 'boolean' }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceId: t.procedure
    .input(type({ id: 'string', 'includeChildren?': 'boolean' }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeAtLatLon: t.procedure
    .input(
      type({
        type: 'string[]',
        lat: 'string',
        lon: 'string',
        'location.lat': 'number',
        'location.lon': 'number',
        Lat: 'string',
        Lon: 'string',
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaceTypeOverlayZLatLonWidthHeight: t.procedure
    .input(
      type({
        z: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        type: 'string[]',
        width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        lat: 'string',
        lon: 'string',
        'location.lat': 'number',
        'location.lon': 'number',
        Lat: 'string',
        Lon: 'string',
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
