import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AutomationRunEntitySchema } from '../components'

const t = initTRPC.create()

export const automationRunsRouter = t.router({
  getAutomationRuns: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        automation_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(AutomationRunEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationRunsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AutomationRunEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
