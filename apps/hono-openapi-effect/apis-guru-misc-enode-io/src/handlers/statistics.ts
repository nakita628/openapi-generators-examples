import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    costSum: Schema.Number.annotate({
                      description: 'Total cost in <CURRENCY>',
                      jsonSchemaExamples: [3.14],
                    }),
                    date: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({
                      description: 'The start date of this sample within the timeseries',
                    }),
                    kw: Schema.Struct({
                      max: Schema.Number.annotate({ jsonSchemaExamples: [78] }),
                      mean: Schema.Number.annotate({ jsonSchemaExamples: [61] }),
                      min: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                    }).annotate({ description: 'Aggregate statistics for charge rate in kW' }),
                    kwhSum: Schema.Number.annotate({
                      description: 'Total power consumption in kWh',
                      jsonSchemaExamples: [120],
                    }),
                    price: Schema.Struct({
                      max: Schema.Number.annotate({ jsonSchemaExamples: [78] }),
                      mean: Schema.Number.annotate({ jsonSchemaExamples: [61] }),
                      min: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                    }).annotate({
                      description: 'Aggregate statistics for power price (<CURRENCY> per kWh)',
                    }),
                  }),
                ).annotate({
                  jsonSchemaExamples: [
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        resolution: Schema.Literals(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('DAY')),
        ),
        startDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        vehicleId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        chargingLocationId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
