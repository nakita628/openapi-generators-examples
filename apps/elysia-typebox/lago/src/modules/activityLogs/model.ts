import { t, type UnwrapSchema } from 'elysia'

export const ActivityLogsModel = {
  findAllActivityLogsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    from_date: t.Optional(t.Date({ example: '2022-08-09' })),
    to_date: t.Optional(t.Date({ example: '2022-08-09' })),
    'activity_types[]': t.Optional(
      t.Array(t.String(), { example: ['billable_metric.created', 'billable_metric.updated'] }),
    ),
    'activity_sources[]': t.Optional(
      t.Array(t.UnionEnum(['api', 'front', 'system'], { default: undefined }), {
        example: ['api', 'front'],
      }),
    ),
    'user_emails[]': t.Optional(t.Array(t.String(), { example: ['dinesh@piedpiper.example'] })),
    external_customer_id: t.Optional(t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' })),
    external_subscription_id: t.Optional(
      t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
    ),
    'resource_ids[]': t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba', '1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    'resource_types[]': t.Optional(t.Array(t.String(), { example: ['BillableMetric', 'Invoice'] })),
  }),
  findActivityLogParams: t.Object({
    activity_id: t.String({ format: 'uuid', example: 'bdc0eda6-ea52-4f72-a46a-94f47a89b546' }),
  }),
} as const

export type ActivityLogsModel = {
  [k in keyof typeof ActivityLogsModel]: UnwrapSchema<(typeof ActivityLogsModel)[k]>
}
