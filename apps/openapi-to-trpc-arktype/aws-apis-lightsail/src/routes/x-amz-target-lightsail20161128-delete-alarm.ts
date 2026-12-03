import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAlarmRequestSchema, DeleteAlarmResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteAlarmRouter = t.router({
  postXAmzTargetLightsail20161128DeleteAlarm: t.procedure
    .input(DeleteAlarmRequestSchema)
    .output(DeleteAlarmResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
