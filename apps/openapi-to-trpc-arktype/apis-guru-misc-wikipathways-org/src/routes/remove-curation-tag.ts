import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const removeCurationTagRouter = t.router({
  getRemoveCurationTag: t.procedure
    .input(
      type({
        pwId: 'string',
        tagName: 'string',
        auth: 'string',
        username: 'string',
        'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
