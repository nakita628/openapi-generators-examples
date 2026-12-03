import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AnomalySchema, HeightSchema } from '../components'

const t = initTRPC.create()

export const egm2008Router = t.router({
  getEgm2008GeoidHeight: t.procedure
    .input(type({ latitude: 'number', longitude: 'number' }))
    .output(HeightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEgm2008GravityAnomaly: t.procedure
    .input(type({ latitude: 'number', longitude: 'number' }))
    .output(AnomalySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
