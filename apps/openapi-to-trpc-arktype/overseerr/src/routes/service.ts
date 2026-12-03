import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const serviceRouter = t.router({
  getServiceRadarr: t.procedure.output(type(RadarrSettingsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServiceRadarrRadarrId: t.procedure
    .input(type({ radarrId: 'number' }))
    .output(type({ 'server?': RadarrSettingsSchema, 'profiles?': ServiceProfileSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarr: t.procedure.output(type(SonarrSettingsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServiceSonarrSonarrId: t.procedure
    .input(type({ sonarrId: 'number' }))
    .output(type({ 'server?': SonarrSettingsSchema, 'profiles?': ServiceProfileSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarrLookupTmdbId: t.procedure
    .input(type({ tmdbId: 'number' }))
    .output(type(SonarrSeriesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
