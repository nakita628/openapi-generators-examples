import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CityListSchema } from '../components'

const t = initTRPC.create()

export const citiesRouter = t.router({
  getCitiesDrillers: t.procedure.output(type(CityListSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCitiesInstallers: t.procedure.output(type(CityListSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
