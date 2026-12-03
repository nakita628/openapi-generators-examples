import { t, type UnwrapSchema } from 'elysia'

export const AvailabilitiesModel = {
  listAvailabilityQuery: t.Object({
    sort: t.Optional(t.Literal('scheduled_start')),
    sort_direction: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    availability: t.Optional(t.Array(t.Literal('available'))),
    descendants_of: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    media_set: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 10 })),
    territory: t.Optional(t.Array(t.UnionEnum(['uk', 'nonuk', 'world'], { default: undefined }))),
    debug: t.Optional(t.Boolean()),
  }),
} as const

export type AvailabilitiesModel = {
  [k in keyof typeof AvailabilitiesModel]: UnwrapSchema<(typeof AvailabilitiesModel)[k]>
}
