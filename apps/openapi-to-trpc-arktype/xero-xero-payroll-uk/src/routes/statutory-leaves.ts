import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmployeeStatutoryLeavesSummariesSchema,
  EmployeeStatutorySickLeaveObjectSchema,
  EmployeeStatutorySickLeaveSchema,
} from '../components'

const t = initTRPC.create()

export const StatutoryLeavesRouter = t.router({
  getStatutoryLeavesSummaryEmployeeID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', 'activeOnly?': 'boolean' }))
    .output(EmployeeStatutoryLeavesSummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatutoryLeavesSick: t.procedure
    .input(EmployeeStatutorySickLeaveSchema)
    .output(EmployeeStatutorySickLeaveObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatutoryLeavesSickStatutorySickLeaveID: t.procedure
    .input(type({ StatutorySickLeaveID: 'string.uuid' }))
    .output(EmployeeStatutorySickLeaveObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
