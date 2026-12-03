import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetContentClassificationLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const contentClassificationLabelsRouter = t.router({
  getContentClassificationLabels: t.procedure
    .input(type({ 'locale?': 'string' }))
    .output(GetContentClassificationLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
