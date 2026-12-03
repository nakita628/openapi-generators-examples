import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TimeMachineSchema } from '../components'

const t = initTRPC.create()

export const timeMachinesRouter = t.router({
  getTimeMachinesTimeMachineName: t.procedure
    .input(type({ 'time-machine-name': 'string' }))
    .output(
      type({
        time_machine: TimeMachineSchema.describe('Resource object representing time_machine\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeMachinesTimeMachineNameTravelForward: t.procedure
    .input(type({ 'time-machine-name': 'string' }))
    .output(
      type({
        time_machine: TimeMachineSchema.describe('Resource object representing time_machine\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeMachinesTimeMachineNameStartAfresh: t.procedure
    .input(type({ 'time-machine-name': 'string' }))
    .output(
      type({
        time_machine: TimeMachineSchema.describe('Resource object representing time_machine\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
