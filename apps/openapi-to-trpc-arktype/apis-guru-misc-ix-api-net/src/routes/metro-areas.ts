import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetroAreaSchema } from '../components'

const t = initTRPC.create()

export const metroAreasRouter = t.router({
  getMetroAreas: t.procedure
    .input(type({ 'id?': 'string[]' }))
    .output(type(MetroAreaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetroAreasId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(type(MetroAreaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
