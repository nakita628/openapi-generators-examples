import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    costSum: Type.Number({
                      description: 'Total cost in <CURRENCY>',
                      examples: [3.14],
                    }),
                    date: Type.String({
                      format: 'date',
                      description: 'The start date of this sample within the timeseries',
                    }),
                    kw: Type.Object(
                      {
                        max: Type.Number({ examples: [78] }),
                        mean: Type.Number({ examples: [61] }),
                        min: Type.Number({ examples: [0] }),
                      },
                      { description: 'Aggregate statistics for charge rate in kW' },
                    ),
                    kwhSum: Type.Number({
                      description: 'Total power consumption in kWh',
                      examples: [120],
                    }),
                    price: Type.Object(
                      {
                        max: Type.Number({ examples: [78] }),
                        mean: Type.Number({ examples: [61] }),
                        min: Type.Number({ examples: [0] }),
                      },
                      { description: 'Aggregate statistics for power price (<CURRENCY> per kWh)' },
                    ),
                  }),
                  {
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
                  },
                ),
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
    toStandardSchemaV1(
      Type.Object({
        resolution: Type.Optional(
          Type.Union(
            [
              Type.Literal('HOUR'),
              Type.Literal('DAY'),
              Type.Literal('WEEK'),
              Type.Literal('MONTH'),
              Type.Literal('YEAR'),
            ],
            { default: 'DAY' },
          ),
        ),
        startDate: Type.String({ format: 'date' }),
        endDate: Type.Optional(Type.String({ format: 'date' })),
        vehicleId: Type.Optional(Type.String({ minLength: 1 })),
        chargingLocationId: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
