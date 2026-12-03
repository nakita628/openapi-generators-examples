import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ForecastSchema,
  LocationWithModeSchema,
  LocationWithSuccessSchema,
  OCSMetaSchema,
  SuccessSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsWeatherStatusApiV1Mode: t.procedure
    .input(
      type({
        mode: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('New mode'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: SuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1UsePersonal: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Location: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithModeSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1Location: t.procedure
    .input(
      type({
        'address?': type('string | null').describe('Any approximative or exact address'),
        'lat?': type('number | null').describe('Latitude in decimal degree format'),
        'lon?': type('number | null').describe('Longitude in decimal degree format'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Forecast: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(type(ForecastSchema).array()).or(type({ error: 'string' })),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Favorites: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1Favorites: t.procedure
    .input(type({ favorites: type('string[]').describe('Favorite addresses') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: SuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
