import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ScheduleTemplateCollectionSchema, ScheduleTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const scheduleTemplateRouter = t.router({
  getScheduleTemplate: t.procedure
    .input(type({ feed_type: 'string', 'limit?': 'string', 'offset?': 'string' }))
    .output(ScheduleTemplateCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduleTemplateScheduleTemplateId: t.procedure
    .input(type({ schedule_template_id: 'string' }))
    .output(ScheduleTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
