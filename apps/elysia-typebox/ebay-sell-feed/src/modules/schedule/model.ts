import { t, type UnwrapSchema } from 'elysia'

export const ScheduleModel = {
  getSchedulesQuery: t.Object({
    feed_type: t.String(),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  createScheduleResponse201: t.Object({}),
  getScheduleParams: t.Object({ schedule_id: t.String() }),
  updateScheduleParams: t.Object({ schedule_id: t.String() }),
  deleteScheduleParams: t.Object({ schedule_id: t.String() }),
  getLatestResultFileParams: t.Object({ schedule_id: t.String() }),
} as const

export type ScheduleModel = {
  [k in keyof typeof ScheduleModel]: UnwrapSchema<(typeof ScheduleModel)[k]>
}
