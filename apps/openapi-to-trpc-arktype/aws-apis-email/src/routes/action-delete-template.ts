import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTemplateRouter = t.router({
  getActionDeleteTemplate: t.procedure
    .input(type({ TemplateName: 'string', Action: "'DeleteTemplate'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTemplate: t.procedure
    .input(type({ Action: "'DeleteTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
