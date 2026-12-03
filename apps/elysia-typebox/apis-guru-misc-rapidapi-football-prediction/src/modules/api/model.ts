import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV2ListFederationsHeaders: t.Object({
    'x-rapidapi-key': t.Optional(t.String({ format: 'uuid' })),
  }),
  getApiV2ListFederationsResponse200: t.Object({ data: t.Optional(t.Array(t.String())) }),
  getApiV2ListFederationsResponse404: t.Object({ errors: t.Optional(t.Object({})) }),
  getApiV2ListMarketsHeaders: t.Object({
    'x-rapidapi-key': t.Optional(t.String({ format: 'uuid' })),
  }),
  getApiV2ListMarketsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        all: t.Optional(t.Array(t.String())),
        allowed_for_your_subscription: t.Optional(t.Array(t.String())),
      }),
    ),
  }),
  getApiV2ListMarketsResponse404: t.Object({ errors: t.Optional(t.Object({})) }),
  getApiV2PerformanceStatsHeaders: t.Object({
    'x-rapidapi-key': t.Optional(t.String({ format: 'uuid' })),
  }),
  getApiV2PerformanceStatsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        accuracy: t.Optional(
          t.Object({
            last_14_days: t.Optional(t.Number()),
            last_30_days: t.Optional(t.Number()),
            last_7_days: t.Optional(t.Number()),
            yesterday: t.Optional(t.Number()),
          }),
        ),
        details: t.Optional(
          t.Object({
            last_14_days: t.Optional(
              t.Object({
                lost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                pending: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                postponed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                won: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
            last_30_days: t.Optional(
              t.Object({
                lost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                pending: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                postponed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                won: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
            last_7_days: t.Optional(
              t.Object({
                lost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                pending: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                postponed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                won: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
            yesterday: t.Optional(
              t.Object({
                lost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                pending: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                postponed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                won: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
          }),
        ),
        market: t.Optional(t.String()),
      }),
    ),
  }),
  getApiV2PerformanceStatsResponse404: t.Object({ errors: t.Optional(t.Object({})) }),
  getApiV2PredictionsHeaders: t.Object({
    'x-rapidapi-key': t.Optional(t.String({ format: 'uuid' })),
  }),
  getApiV2PredictionsResponse404: t.Object({ errors: t.Optional(t.Object({})) }),
  getApiV2PredictionsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV2PredictionsByIdResponse200: t.Object({ data: t.Optional(t.Array(t.Object({}))) }),
  getApiV2PredictionsByIdResponse404: t.Object({ errors: t.Optional(t.Object({})) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
