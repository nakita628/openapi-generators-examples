import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type({
                  costSum: type('number').describe('Total cost in <CURRENCY>'),
                  date: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ).describe('The start date of this sample within the timeseries'),
                  kw: type({ max: 'number', mean: 'number', min: 'number' }).describe(
                    'Aggregate statistics for charge rate in kW',
                  ),
                  kwhSum: type('number').describe('Total power consumption in kWh'),
                  price: type({ max: 'number', mean: 'number', min: 'number' }).describe(
                    'Aggregate statistics for power price (<CURRENCY> per kWh)',
                  ),
                }),
              ).array(),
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
    type({
      'resolution?': "'HOUR' | 'DAY' | 'WEEK' | 'MONTH' | 'YEAR'",
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'vehicleId?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'chargingLocationId?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
