import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const statisticsHandler = new Hono().get(
  '/statistics/charging',
  describeRoute({
    description:
      'Returns a normalized timeseries of statistics about power consumption and price for the User.',
    operationId: 'getStatisticsCharging',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z
                .array(
                  z.object({
                    costSum: z
                      .number()
                      .meta({ description: 'Total cost in <CURRENCY>', examples: [3.14] }),
                    date: z.iso
                      .date()
                      .meta({ description: 'The start date of this sample within the timeseries' }),
                    kw: z
                      .object({
                        max: z.number().meta({ examples: [78] }),
                        mean: z.number().meta({ examples: [61] }),
                        min: z.number().meta({ examples: [0] }),
                      })
                      .meta({ description: 'Aggregate statistics for charge rate in kW' }),
                    kwhSum: z
                      .number()
                      .meta({ description: 'Total power consumption in kWh', examples: [120] }),
                    price: z
                      .object({
                        max: z.number().meta({ examples: [78] }),
                        mean: z.number().meta({ examples: [61] }),
                        min: z.number().meta({ examples: [0] }),
                      })
                      .meta({
                        description: 'Aggregate statistics for power price (<CURRENCY> per kWh)',
                      }),
                  }),
                )
                .meta({
                  examples: [
                    [
                      {
                        costSum: 3.14,
                        date: '2021-01-19T09:37:36.845Z',
                        kw: { max: 78, mean: 61, min: 0 },
                        kwhSum: 120,
                        price: { max: 14.4, mean: 14.1, min: 13.8 },
                      },
                    ],
                  ],
                }),
            ),
          },
        },
        description: 'Successful',
      },
    },
    security: [{ UserAccessToken: [] }],
    summary: 'Get User Charging Statistics',
    tags: ['Statistics'],
  }),
  validator(
    'query',
    z.object({
      resolution: z.enum(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']).default('DAY').exactOptional(),
      startDate: z.iso.date(),
      endDate: z.iso.date().exactOptional(),
      vehicleId: z.string().min(1).exactOptional(),
      chargingLocationId: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
