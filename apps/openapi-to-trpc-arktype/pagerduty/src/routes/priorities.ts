import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, PrioritySchema } from '../components'

const t = initTRPC.create()

export const prioritiesRouter = t.router({
  getPriorities: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer', 'total?': 'boolean' }))
    .output(type(PaginationSchema).and(type({ priorities: type(PrioritySchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
