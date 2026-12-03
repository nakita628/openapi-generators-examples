import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LeaveApplicationSchema, LeaveApplicationsSchema } from '../components'

const t = initTRPC.create()

export const LeaveApplicationsRouter = t.router({
  getLeaveApplications: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'page?': 'number.integer' }))
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplications: t.procedure
    .input(type(LeaveApplicationSchema).array())
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveApplicationsV2: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'page?': 'number.integer' }))
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveApplicationsLeaveApplicationID: t.procedure
    .input(type({ LeaveApplicationID: 'string.uuid' }))
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationID: t.procedure
    .input(type({ LeaveApplicationID: 'string.uuid', body: type(LeaveApplicationSchema).array() }))
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationIDApprove: t.procedure
    .input(type({ LeaveApplicationID: 'string.uuid' }))
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationIDReject: t.procedure
    .input(type({ LeaveApplicationID: 'string.uuid' }))
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
