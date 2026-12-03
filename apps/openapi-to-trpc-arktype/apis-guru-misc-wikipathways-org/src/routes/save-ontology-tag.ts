import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const saveOntologyTagRouter = t.router({
  getSaveOntologyTag: t.procedure
    .input(
      type({
        pwId: 'string',
        term: 'string',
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
