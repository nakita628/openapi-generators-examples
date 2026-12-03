import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeyParamSchema,
  BiasCountryIsoParamSchema,
  BiasIpParamSchema,
  BiasLonLatParamSchema,
  CountryIsoParamSchema,
  PlaceResponseSchema,
  ResolvePlaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const placesRouter = t.router({
  getPlaces: t.procedure
    .input(
      type({
        api_key: ApiKeyParamSchema,
        'query?': 'string',
        'country_iso?': CountryIsoParamSchema,
        'bias_country_iso?': BiasCountryIsoParamSchema,
        'bias_lonlat?': BiasLonLatParamSchema,
        'bias_ip?': BiasIpParamSchema,
      }),
    )
    .output(PlaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesPlace: t.procedure
    .input(type({ place: 'string', 'api_key?': ApiKeyParamSchema }))
    .output(ResolvePlaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
