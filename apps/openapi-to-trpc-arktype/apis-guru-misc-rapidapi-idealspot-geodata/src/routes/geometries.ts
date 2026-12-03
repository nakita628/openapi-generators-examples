import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  Describetheregionwithin5minutedriveTimeofageographicpointSchema,
  FetchAdministrativeRegionsusingLatLngSchema,
} from '../components'

const t = initTRPC.create()

export const geometriesRouter = t.router({
  getGeometriesGeometry: t.procedure
    .input(type({ 'location[]': 'string' }))
    .output(Describetheregionwithin5minutedriveTimeofageographicpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeometriesRegionsIntersectingLatitudeLongitude: t.procedure
    .input(type({ latitude: 'number', longitude: 'number' }))
    .output(FetchAdministrativeRegionsusingLatLngSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
