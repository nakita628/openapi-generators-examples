import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmployeeSchema, EmployeesSchema } from '../components'

const t = initTRPC.create()

export const EmployeesRouter = t.router({
  getEmployees: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'page?': 'number.integer' }))
    .output(EmployeesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployees: t.procedure
    .input(type(EmployeeSchema).array())
    .output(EmployeesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeID: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', body: type(EmployeeSchema).array() }))
    .output(EmployeesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
