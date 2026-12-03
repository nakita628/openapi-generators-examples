import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DriverRaceProjectionSchema,
  DriverSchema,
  RaceResultSchema,
  RaceSchema,
  SeriesSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDriverRaceProjectionsRaceid: t.procedure
    .input(type({ format: "'xml' | 'json'", raceid: 'string' }))
    .output(type(DriverRaceProjectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDriverDriverid: t.procedure
    .input(type({ format: "'xml' | 'json'", driverid: 'string' }))
    .output(DriverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDrivers: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(DriverSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRaceresultRaceid: t.procedure
    .input(type({ format: "'xml' | 'json'", raceid: 'string' }))
    .output(RaceResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRacesSeason: t.procedure
    .input(type({ format: "'xml' | 'json'", season: 'string' }))
    .output(type(RaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSeries: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(SeriesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
