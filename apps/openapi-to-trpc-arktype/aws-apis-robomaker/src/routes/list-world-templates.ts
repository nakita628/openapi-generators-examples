import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWorldTemplatesResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldTemplatesRouter = t.router({
  postListWorldTemplates: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListWorldTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
