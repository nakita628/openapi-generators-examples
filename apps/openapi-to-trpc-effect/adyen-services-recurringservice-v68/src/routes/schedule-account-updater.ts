import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ScheduleAccountUpdaterRequestSchema,
  ScheduleAccountUpdaterResultSchema,
} from '../components'

const t = initTRPC.create()

export const scheduleAccountUpdaterRouter = t.router({
  postScheduleAccountUpdater: t.procedure
    .input(Schema.toStandardSchemaV1(ScheduleAccountUpdaterRequestSchema))
    .output(Schema.toStandardSchemaV1(ScheduleAccountUpdaterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
