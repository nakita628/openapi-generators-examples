import { t, type UnwrapSchema } from 'elysia'

export const PeopleModel = {
  listPeopleQuery: t.Object({
    authority: t.Optional(t.String()),
    has_external_id: t.Optional(t.Array(t.UnionEnum(['true', 'false'], { default: undefined }))),
    id: t.Optional(t.Array(t.String())),
    id_type: t.Optional(t.String()),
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
    programme: t.Optional(t.String()),
    q: t.Optional(t.String()),
  }),
} as const

export type PeopleModel = { [k in keyof typeof PeopleModel]: UnwrapSchema<(typeof PeopleModel)[k]> }
