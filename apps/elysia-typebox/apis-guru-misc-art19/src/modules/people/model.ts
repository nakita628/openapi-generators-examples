import { t, type UnwrapSchema } from 'elysia'

export const PeopleModel = {
  getPeopleQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    q: t.Optional(t.String()),
    sort: t.Optional(
      t.Array(
        t.UnionEnum(['created_at', 'first_name', 'last_name', 'updated_at'], {
          default: undefined,
        }),
        { default: 'last_name,first_name' },
      ),
    ),
  }),
  getPeopleByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type PeopleModel = { [k in keyof typeof PeopleModel]: UnwrapSchema<(typeof PeopleModel)[k]> }
