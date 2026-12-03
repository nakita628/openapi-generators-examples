import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const employeesRouter = t.router({
  getEmployeesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'id?': 'string', 'username?': 'string', 'managerId?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
