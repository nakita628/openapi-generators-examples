import { t, type UnwrapSchema } from 'elysia'

export const ScheduleModel = {
  getChannelStreamScheduleQuery: t.Object({
    broadcaster_id: t.String(),
    id: t.Optional(t.Array(t.String())),
    start_time: t.Optional(t.Date()),
    utc_offset: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  getChannelIcalendarQuery: t.Object({ broadcaster_id: t.String() }),
  updateChannelStreamScheduleQuery: t.Object({
    broadcaster_id: t.String(),
    is_vacation_enabled: t.Optional(t.Boolean()),
    vacation_start_time: t.Optional(t.Date()),
    vacation_end_time: t.Optional(t.Date()),
    timezone: t.Optional(t.String()),
  }),
  createChannelStreamScheduleSegmentQuery: t.Object({ broadcaster_id: t.String() }),
  deleteChannelStreamScheduleSegmentQuery: t.Object({ broadcaster_id: t.String(), id: t.String() }),
  updateChannelStreamScheduleSegmentQuery: t.Object({ broadcaster_id: t.String(), id: t.String() }),
} as const

export type ScheduleModel = {
  [k in keyof typeof ScheduleModel]: UnwrapSchema<(typeof ScheduleModel)[k]>
}
