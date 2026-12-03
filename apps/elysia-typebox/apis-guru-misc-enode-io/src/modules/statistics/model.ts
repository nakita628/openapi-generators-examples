import { t, type UnwrapSchema } from 'elysia'

export const StatisticsModel = {
  getStatisticsChargingQuery: t.Object({
    resolution: t.Optional(
      t.UnionEnum(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR'], { default: 'DAY' }),
    ),
    startDate: t.Date(),
    endDate: t.Optional(t.Date()),
    vehicleId: t.Optional(t.String({ minLength: 1 })),
    chargingLocationId: t.Optional(t.String()),
  }),
  getStatisticsChargingResponse200: t.Array(
    t.Object({
      costSum: t.Number({ example: 3.14, description: 'Total cost in <CURRENCY>' }),
      date: t.Date({ description: 'The start date of this sample within the timeseries' }),
      kw: t.Object(
        {
          max: t.Number({ example: 78 }),
          mean: t.Number({ example: 61 }),
          min: t.Number({ example: 0 }),
        },
        { description: 'Aggregate statistics for charge rate in kW' },
      ),
      kwhSum: t.Number({ example: 120, description: 'Total power consumption in kWh' }),
      price: t.Object(
        {
          max: t.Number({ example: 78 }),
          mean: t.Number({ example: 61 }),
          min: t.Number({ example: 0 }),
        },
        { description: 'Aggregate statistics for power price (<CURRENCY> per kWh)' },
      ),
    }),
    {
      example: [
        {
          costSum: 3.14,
          date: '2021-01-19T09:37:36.845Z',
          kw: { max: 78, mean: 61, min: 0 },
          kwhSum: 120,
          price: { max: 14.4, mean: 14.1, min: 13.8 },
        },
      ],
    },
  ),
} as const

export type StatisticsModel = {
  [k in keyof typeof StatisticsModel]: UnwrapSchema<(typeof StatisticsModel)[k]>
}
