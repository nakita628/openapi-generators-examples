import { t, type UnwrapSchema } from 'elysia'

export const CalendarDatesModel = {
  getCalendarDatesQuery: t.Object({
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_start_date: t.Optional(t.Date()),
    calendar_category_id: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_end_date: t.Optional(t.Date()),
    event_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    description: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: '-start_date' })),
    max_end_date: t.Optional(t.Date()),
    summary: t.Optional(t.Array(t.String())),
    max_start_date: t.Optional(t.Date()),
  }),
  getCalendarDatesExportQuery: t.Object({
    renderer: t.Optional(t.UnionEnum(['ics', 'csv'], { default: 'ics' })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_start_date: t.Optional(t.Date()),
    calendar_category_id: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_end_date: t.Optional(t.Date()),
    event_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    description: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: '-start_date' })),
    max_end_date: t.Optional(t.Date()),
    summary: t.Optional(t.Array(t.String())),
    max_start_date: t.Optional(t.Date()),
  }),
} as const

export type CalendarDatesModel = {
  [k in keyof typeof CalendarDatesModel]: UnwrapSchema<(typeof CalendarDatesModel)[k]>
}
