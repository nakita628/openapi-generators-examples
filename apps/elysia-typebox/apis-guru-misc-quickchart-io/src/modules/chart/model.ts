import { t, type UnwrapSchema } from 'elysia'

export const ChartModel = {
  getChartQuery: t.Object({
    chart: t.Optional(t.String()),
    width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.String()),
    backgroundColor: t.Optional(t.String()),
  }),
  postChartBody: t.Object({
    backgroundColor: t.Optional(t.String({ description: 'The background color of the chart.' })),
    chart: t.Optional(t.Object({}, { description: 'The chart configuration in JSON format.' })),
    format: t.Optional(
      t.String({
        description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
      }),
    ),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The height of the chart in pixels.' }),
    ),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The width of the chart in pixels.' }),
    ),
  }),
} as const

export type ChartModel = { [k in keyof typeof ChartModel]: UnwrapSchema<(typeof ChartModel)[k]> }
