import { t, type UnwrapSchema } from 'elysia'

export const ScheduleTemplateModel = {
  getScheduleTemplatesQuery: t.Object({
    feed_type: t.String(),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  getScheduleTemplateParams: t.Object({ schedule_template_id: t.String() }),
} as const

export type ScheduleTemplateModel = {
  [k in keyof typeof ScheduleTemplateModel]: UnwrapSchema<(typeof ScheduleTemplateModel)[k]>
}
