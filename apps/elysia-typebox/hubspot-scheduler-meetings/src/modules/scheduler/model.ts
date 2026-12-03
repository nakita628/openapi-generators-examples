import { t, type UnwrapSchema } from 'elysia'

export const SchedulerModel = {
  postScheduler202609MeetingsCalendarQuery: t.Object({
    organizerUserId: t.String({ example: null }),
  }),
  getScheduler202609MeetingsMeetingLinksQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    name: t.Optional(t.String({ example: null })),
    organizerUserId: t.Optional(t.String({ example: null })),
    type: t.Optional(
      t.UnionEnum(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR'], {
        example: null,
        default: undefined,
      }),
    ),
  }),
  getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugParams: t.Object({
    slug: t.String({ example: null }),
  }),
  getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugQuery: t.Object({
    timezone: t.String({ example: null }),
    monthOffset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getScheduler202609MeetingsMeetingLinksBookSlugParams: t.Object({
    slug: t.String({ example: null }),
  }),
  getScheduler202609MeetingsMeetingLinksBookSlugQuery: t.Object({
    timezone: t.String({ example: null }),
  }),
} as const

export type SchedulerModel = {
  [k in keyof typeof SchedulerModel]: UnwrapSchema<(typeof SchedulerModel)[k]>
}
