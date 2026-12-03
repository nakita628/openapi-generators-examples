import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListTemplatesRouter = t.router({
  getActionListTemplates: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxItems?': 'number.integer',
        Action: "'ListTemplates'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListTemplates: t.procedure
    .input(type({ Action: "'ListTemplates'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
