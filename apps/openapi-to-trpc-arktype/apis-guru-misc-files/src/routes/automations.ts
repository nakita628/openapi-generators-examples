import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AutomationEntitySchema } from '../components'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomations: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'with_deleted?': 'boolean',
        'automation?': 'string',
      }),
    )
    .output(type(AutomationEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomations: t.procedure.output(AutomationEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAutomationsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AutomationEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AutomationEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
