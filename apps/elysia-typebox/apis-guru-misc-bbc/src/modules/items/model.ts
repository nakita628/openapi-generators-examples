import { t, type UnwrapSchema } from 'elysia'

export const ItemsModel = {
  listItemsQuery: t.Object({
    sort: t.Optional(t.Literal('pid')),
    sort_direction: t.Optional(t.Literal('descending')),
    mixin: t.Optional(
      t.Array(
        t.UnionEnum(['contributions', 'images', 'offset', 'play_event'], { default: undefined }),
      ),
    ),
    authority: t.Optional(t.String()),
    id: t.Optional(t.Array(t.String())),
    id_type: t.Optional(t.String()),
    item_type: t.Optional(
      t.Array(
        t.UnionEnum(['chapter', 'highlight', 'music', 'speech', 'other'], { default: undefined }),
      ),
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
    programme: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    q: t.Optional(t.String()),
    segment_event: t.Optional(t.String()),
  }),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
