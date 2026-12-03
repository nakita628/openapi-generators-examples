import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesEmailInfo: t.procedure.input(type({ 'email_template_id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplatesEmailList: t.procedure
    .input(
      type({
        'modified_after?': 'string',
        'modified_before?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
