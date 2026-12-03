import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetTemplateRouter = t.router({
  getActionGetTemplate: t.procedure
    .input(type({ TemplateName: 'string', Action: "'GetTemplate'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTemplate: t.procedure
    .input(type({ Action: "'GetTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
