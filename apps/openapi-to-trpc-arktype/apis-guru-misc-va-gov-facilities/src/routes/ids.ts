import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FacilitiesIdsResponseSchema } from '../components'

const t = initTRPC.create()

export const idsRouter = t.router({
  getIds: t.procedure
    .input(type({ 'type?': "'health' | 'cemetery' | 'benefits' | 'vet_center'" }))
    .output(FacilitiesIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
