import { t, type UnwrapSchema } from 'elysia'

export const ScheduleModel = {
  listScheduleQuery: t.Object({
    channelId: t.String(),
    start: t.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' }),
    end: t.Optional(t.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' })),
    aliases: t.Optional(t.Boolean({ default: true })),
  }),
  listScheduleResponse200: t.Object({}),
} as const

export type ScheduleModel = {
  [k in keyof typeof ScheduleModel]: UnwrapSchema<(typeof ScheduleModel)[k]>
}
