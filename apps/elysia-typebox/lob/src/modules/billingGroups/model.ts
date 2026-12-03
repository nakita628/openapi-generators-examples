import { t, type UnwrapSchema } from 'elysia'
import { DateFilterSchema } from '../../components/schemas'

export const BillingGroupsModel = {
  billing_group_retrieveParams: t.Object({
    bg_id: t.String({
      pattern: '^bg_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bg_`.',
    }),
  }),
  billing_group_updateParams: t.Object({
    bg_id: t.String({
      pattern: '^bg_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bg_`.',
    }),
  }),
  billing_groups_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    include: t.Optional(t.Array(t.String())),
    date_created: t.Optional(DateFilterSchema),
    date_modified: t.Optional(DateFilterSchema),
    sort_by: t.Optional(
      t.Intersect([
        t.Object({
          date_created: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          date_modified: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
  }),
} as const

export type BillingGroupsModel = {
  [k in keyof typeof BillingGroupsModel]: UnwrapSchema<(typeof BillingGroupsModel)[k]>
}
