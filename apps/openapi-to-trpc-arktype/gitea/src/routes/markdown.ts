import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MarkdownOptionSchema } from '../components'

const t = initTRPC.create()

export const markdownRouter = t.router({
  postMarkdown: t.procedure
    .input(MarkdownOptionSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarkdownRaw: t.procedure.output(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
