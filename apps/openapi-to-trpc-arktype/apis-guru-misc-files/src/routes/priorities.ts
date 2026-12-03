import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PriorityEntitySchema } from '../components'

const t = initTRPC.create()

export const prioritiesRouter = t.router({
  getPriorities: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        path: 'string',
      }),
    )
    .output(type(PriorityEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
