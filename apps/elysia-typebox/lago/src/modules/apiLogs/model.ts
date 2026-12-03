import { t, type UnwrapSchema } from 'elysia'

export const ApiLogsModel = {
  findAllApiLogsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    from_date: t.Optional(t.Date({ example: '2022-08-09' })),
    to_date: t.Optional(t.Date({ example: '2022-08-09' })),
    'http_methods[]': t.Optional(
      t.Array(t.UnionEnum(['post', 'put', 'patch', 'delete'], { default: undefined }), {
        example: ['post', 'put'],
      }),
    ),
    'http_statuses[]': t.Optional(
      t.Array(
        t.Union([
          t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
          t.Integer({ minimum: 100, maximum: 599 }),
        ]),
        { example: ['failed', 'succeeded', 404] },
      ),
    ),
    api_version: t.Optional(t.String({ example: 'v1' })),
    'request_paths[]': t.Optional(
      t.Array(t.String(), { example: ['/api/v1/billable_metrics', '*billable_metrics*'] }),
    ),
    'clients[]': t.Optional(t.Array(t.String(), { example: ['Lago Ruby v1.26.0'] })),
  }),
  findApiLogParams: t.Object({
    request_id: t.String({ example: 'bdc0eda6-ea52-4f72-a46a-94f47a89b546' }),
  }),
} as const

export type ApiLogsModel = {
  [k in keyof typeof ApiLogsModel]: UnwrapSchema<(typeof ApiLogsModel)[k]>
}
