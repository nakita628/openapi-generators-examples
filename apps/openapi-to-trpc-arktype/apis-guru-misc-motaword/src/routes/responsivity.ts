import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResponsivityListSchema } from '../components'

const t = initTRPC.create()

export const responsivityRouter = t.router({
  getResponsivity: t.procedure
    .input(type({ 'period?': "'monthly' | 'weekly'" }))
    .output(ResponsivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
