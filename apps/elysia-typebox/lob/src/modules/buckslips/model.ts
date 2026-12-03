import { t, type UnwrapSchema } from 'elysia'

export const BuckslipsModel = {
  buckslips_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    'before/after': t.Optional(
      t.Intersect([
        t.Object({
          before: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    include: t.Optional(t.Array(t.String())),
  }),
  buckslip_retrieveParams: t.Object({
    buckslip_id: t.String({
      pattern: '^bck_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bck_`.',
    }),
  }),
  buckslip_deleteParams: t.Object({
    buckslip_id: t.String({
      pattern: '^bck_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bck_`.',
    }),
  }),
  buckslip_updateParams: t.Object({
    buckslip_id: t.String({
      pattern: '^bck_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bck_`.',
    }),
  }),
  buckslip_orders_retrieveParams: t.Object({
    buckslip_id: t.String({
      pattern: '^bck_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bck_`.',
    }),
  }),
  buckslip_orders_retrieveQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  buckslip_order_createParams: t.Object({
    buckslip_id: t.String({
      pattern: '^bck_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bck_`.',
    }),
  }),
} as const

export type BuckslipsModel = {
  [k in keyof typeof BuckslipsModel]: UnwrapSchema<(typeof BuckslipsModel)[k]>
}
