import { t, type UnwrapSchema } from 'elysia'

export const ServicesModel = {
  listServicesQuery: t.Object({
    end_from: t.Optional(t.Date()),
    end_to: t.Optional(t.Date()),
    mid: t.Optional(t.Array(t.String())),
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
    q: t.Optional(t.String()),
    service_type: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Interactive',
            'Local Radio',
            'Master Brand Only',
            'National Radio',
            'On Demand',
            'Regional Radio',
            'Simulcast',
            'TV',
            'Web Only',
            'Webcast',
          ],
          { default: undefined },
        ),
      ),
    ),
    sid: t.Optional(t.Array(t.String())),
    start_from: t.Optional(t.Date()),
    start_to: t.Optional(t.Date()),
  }),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
