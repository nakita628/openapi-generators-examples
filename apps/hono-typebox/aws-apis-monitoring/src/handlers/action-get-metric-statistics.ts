import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DimensionSchema, StatisticSchema, ExtendedStatisticSchema } from '../components'

export const actionGetMetricStatisticsHandler = new Hono()
  .get(
    '/#Action=GetMetricStatistics',
    tbValidator(
      'query',
      Type.Object({
        Namespace: Type.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 }),
        MetricName: Type.String({ minLength: 1, maxLength: 255 }),
        Dimensions: Type.Optional(Type.Array(DimensionSchema, { maxItems: 30 })),
        StartTime: Type.String({ format: 'date-time' }),
        EndTime: Type.String({ format: 'date-time' }),
        Period: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        Statistics: Type.Optional(Type.Array(StatisticSchema, { minItems: 1, maxItems: 5 })),
        ExtendedStatistics: Type.Optional(
          Type.Array(ExtendedStatisticSchema, { minItems: 1, maxItems: 10 }),
        ),
        Unit: Type.Optional(
          Type.Union([
            Type.Literal('Seconds'),
            Type.Literal('Microseconds'),
            Type.Literal('Milliseconds'),
            Type.Literal('Bytes'),
            Type.Literal('Kilobytes'),
            Type.Literal('Megabytes'),
            Type.Literal('Gigabytes'),
            Type.Literal('Terabytes'),
            Type.Literal('Bits'),
            Type.Literal('Kilobits'),
            Type.Literal('Megabits'),
            Type.Literal('Gigabits'),
            Type.Literal('Terabits'),
            Type.Literal('Percent'),
            Type.Literal('Count'),
            Type.Literal('Bytes/Second'),
            Type.Literal('Kilobytes/Second'),
            Type.Literal('Megabytes/Second'),
            Type.Literal('Gigabytes/Second'),
            Type.Literal('Terabytes/Second'),
            Type.Literal('Bits/Second'),
            Type.Literal('Kilobits/Second'),
            Type.Literal('Megabits/Second'),
            Type.Literal('Gigabits/Second'),
            Type.Literal('Terabits/Second'),
            Type.Literal('Count/Second'),
            Type.Literal('None'),
          ]),
        ),
        Action: Type.Literal('GetMetricStatistics'),
        Version: Type.Literal('2010-08-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetMetricStatistics',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('GetMetricStatistics'),
        Version: Type.Literal('2010-08-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
