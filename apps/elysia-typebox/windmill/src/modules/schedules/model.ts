import { t, type UnwrapSchema } from 'elysia'

export const SchedulesModel = {
  previewScheduleBody: t.Object({
    schedule: t.String(),
    timezone: t.String(),
    cron_version: t.Optional(t.String()),
  }),
  previewScheduleResponse200: t.Array(t.Date()),
} as const

export type SchedulesModel = {
  [k in keyof typeof SchedulesModel]: UnwrapSchema<(typeof SchedulesModel)[k]>
}
