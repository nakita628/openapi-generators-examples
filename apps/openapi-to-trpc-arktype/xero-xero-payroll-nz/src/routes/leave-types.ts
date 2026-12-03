import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LeaveTypeObjectSchema, LeaveTypeSchema, LeaveTypesSchema } from '../components'

const t = initTRPC.create()

export const LeaveTypesRouter = t.router({
  getLeaveTypes: t.procedure
    .input(type({ 'page?': 'number.integer', 'ActiveOnly?': 'boolean' }))
    .output(LeaveTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveTypes: t.procedure
    .input(LeaveTypeSchema)
    .output(LeaveTypeObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveTypesLeaveTypeID: t.procedure
    .input(type({ LeaveTypeID: 'string.uuid' }))
    .output(LeaveTypeObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
