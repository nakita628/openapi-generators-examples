import { t, type UnwrapSchema } from 'elysia'

export const ForecastSubmissionsModel = {
  getForecastSubmissions202609EventsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 100,
      }),
    ),
    occurredAfter: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    occurredBefore: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
  }),
} as const

export type ForecastSubmissionsModel = {
  [k in keyof typeof ForecastSubmissionsModel]: UnwrapSchema<(typeof ForecastSubmissionsModel)[k]>
}
