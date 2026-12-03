import { t, type UnwrapSchema } from 'elysia'

export const VersionsModel = {
  listVersionsQuery: t.Object({
    availability: t.Optional(t.Array(t.Literal('available'))),
    descendants_of: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    media_set: t.Optional(t.Array(t.String())),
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
    payment_type: t.Optional(
      t.Array(t.UnionEnum(['free', 'bbcstore', 'uscansvod'], { default: undefined })),
    ),
    pid: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    embargoed: t.Optional(t.UnionEnum(['include', 'exclude', 'only'], { default: undefined })),
  }),
} as const

export type VersionsModel = {
  [k in keyof typeof VersionsModel]: UnwrapSchema<(typeof VersionsModel)[k]>
}
