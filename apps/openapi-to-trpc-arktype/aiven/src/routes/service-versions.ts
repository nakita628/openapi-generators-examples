import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServiceVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceVersionsRouter = t.router({
  getServiceVersions: t.procedure
    .input(type({ 'visible_until?': "'end-of-availability' | 'end-of-life'" }))
    .output(ListServiceVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
