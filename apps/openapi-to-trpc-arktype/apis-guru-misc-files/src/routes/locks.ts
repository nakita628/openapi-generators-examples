import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LockEntitySchema } from '../components'

const t = initTRPC.create()

export const locksRouter = t.router({
  getLocksPath: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        path: 'string',
        'include_children?': 'boolean',
      }),
    )
    .output(type(LockEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocksPath: t.procedure
    .input(type({ path: 'string' }))
    .output(LockEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocksPath: t.procedure.input(type({ path: 'string', token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
