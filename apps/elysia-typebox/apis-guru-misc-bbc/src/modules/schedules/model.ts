import { t, type UnwrapSchema } from 'elysia'

export const SchedulesModel = {
  listSchedulesQuery: t.Object({
    sort: t.Optional(t.Literal('start_date')),
    sort_direction: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    mixin: t.Optional(
      t.Array(t.UnionEnum(['ancestor_titles', 'images', 'titles'], { default: undefined })),
    ),
    authority: t.Optional(t.Array(t.String())),
    descendants_of: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    end_from: t.Optional(t.Date()),
    end_to: t.Optional(t.Date()),
    format: t.Optional(t.Array(t.String())),
    genre: t.Optional(t.Array(t.String())),
    group: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    id: t.Optional(t.Array(t.String())),
    id_type: t.Optional(t.Array(t.String())),
    item: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 10 })),
    partner_id: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    partner_pid: t.Optional(
      t.Array(
        t.String({
          pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
          minLength: 8,
          default: 's0000001',
        }),
      ),
    ),
    people: t.Optional(t.String()),
    pid: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    q: t.Optional(t.String()),
    repeat: t.Optional(t.Boolean()),
    schedule_day: t.Optional(t.Date()),
    schedule_day_from: t.Optional(t.Date()),
    schedule_day_to: t.Optional(t.Date()),
    service_master_brand: t.Optional(t.Array(t.String())),
    sid: t.Optional(t.Array(t.String())),
    start_from: t.Optional(t.Date()),
    start_to: t.Optional(t.Date()),
    version: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
  }),
} as const

export type SchedulesModel = {
  [k in keyof typeof SchedulesModel]: UnwrapSchema<(typeof SchedulesModel)[k]>
}
