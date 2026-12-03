import { t, type UnwrapSchema } from 'elysia'

export const SchedulesModel = {
  getSchedulesQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(
        [
          'monday',
          'tuesday',
          'wednesday',
          'thursday',
          'friday',
          'saturday',
          'sunday',
          'unknown',
          'other',
        ],
        { default: undefined },
      ),
    ),
    kids: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    sfw: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    unapproved: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type SchedulesModel = {
  [k in keyof typeof SchedulesModel]: UnwrapSchema<(typeof SchedulesModel)[k]>
}
