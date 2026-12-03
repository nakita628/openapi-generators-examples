import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const removeOntologyTagRouter = t.router({
  getRemoveOntologyTag: t.procedure
    .input(
      type({
        pwId: 'string',
        termId: 'string',
        auth: 'string',
        user: 'string',
        'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
