import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MarkupOptionSchema } from '../components'

const t = initTRPC.create()

export const markupRouter = t.router({
  postMarkup: t.procedure
    .input(MarkupOptionSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
