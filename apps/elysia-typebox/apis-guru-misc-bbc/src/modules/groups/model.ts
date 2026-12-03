import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  listGroupsQuery: t.Object({
    sort: t.Optional(t.Literal('pid')),
    sort_direction: t.Optional(t.Literal('descending')),
    mixin: t.Optional(
      t.Array(
        t.UnionEnum(['alternate_images', 'group_for', 'images', 'related_links'], {
          default: undefined,
        }),
      ),
    ),
    for_descendants_of: t.Optional(
      t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
    ),
    for_programme: t.Optional(
      t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
    ),
    group: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    group_type: t.Optional(
      t.Array(
        t.UnionEnum(['collection', 'franchise', 'gallery', 'season'], { default: undefined }),
      ),
    ),
    member: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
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
    pid: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    q: t.Optional(t.String()),
    embargoed: t.Optional(t.UnionEnum(['include', 'exclude', 'only'], { default: undefined })),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
