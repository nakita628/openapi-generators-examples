import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.array(
                  v.object({
                    costSum: v.pipe(
                      v.number(),
                      v.description('Total cost in <CURRENCY>'),
                      v.metadata({ examples: [3.14] }),
                    ),
                    date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('The start date of this sample within the timeseries'),
                    ),
                    kw: v.pipe(
                      v.object({
                        max: v.pipe(v.number(), v.metadata({ examples: [78] })),
                        mean: v.pipe(v.number(), v.metadata({ examples: [61] })),
                        min: v.pipe(v.number(), v.metadata({ examples: [0] })),
                      }),
                      v.description('Aggregate statistics for charge rate in kW'),
                    ),
                    kwhSum: v.pipe(
                      v.number(),
                      v.description('Total power consumption in kWh'),
                      v.metadata({ examples: [120] }),
                    ),
                    price: v.pipe(
                      v.object({
                        max: v.pipe(v.number(), v.metadata({ examples: [78] })),
                        mean: v.pipe(v.number(), v.metadata({ examples: [61] })),
                        min: v.pipe(v.number(), v.metadata({ examples: [0] })),
                      }),
                      v.description('Aggregate statistics for power price (<CURRENCY> per kWh)'),
                    ),
                  }),
                ),
                v.metadata({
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
    v.object({
      resolution: v.optional(v.picklist(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']), 'DAY'),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      vehicleId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      chargingLocationId: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
