import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GitignoreTemplateInfoSchema } from '../components'

const t = initTRPC.create()

export const gitignoreRouter = t.router({
  getGitignoreTemplates: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGitignoreTemplatesName: t.procedure
    .input(type({ name: 'string' }))
    .output(GitignoreTemplateInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
