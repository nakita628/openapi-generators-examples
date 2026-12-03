import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DimensionSchema, DescribeAlarmsForMetricOutputSchema } from '../components'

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

export const actionDescribeAlarmsForMetricHandler = new Hono()
  .get(
    '/#Action=DescribeAlarmsForMetric',
    describeRoute({
      operationId: 'GET_DescribeAlarmsForMetric',
      description:
        '<p>Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit.</p> <p>This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DescribeAlarmsForMetricOutputSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MetricName: Type.String({ minLength: 1, maxLength: 255 }),
          Namespace: Type.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 }),
          Statistic: Type.Optional(
            Type.Union([
              Type.Literal('SampleCount'),
              Type.Literal('Average'),
              Type.Literal('Sum'),
              Type.Literal('Minimum'),
              Type.Literal('Maximum'),
            ]),
          ),
          ExtendedStatistic: Type.Optional(Type.String()),
          Dimensions: Type.Optional(Type.Array(DimensionSchema, { maxItems: 30 })),
          Period: Type.Optional(
            Codec(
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
          Action: Type.Literal('DescribeAlarmsForMetric'),
          Version: Type.Literal('2010-08-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeAlarmsForMetric',
    describeRoute({
      operationId: 'POST_DescribeAlarmsForMetric',
      description:
        '<p>Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit.</p> <p>This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DescribeAlarmsForMetricOutputSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DescribeAlarmsForMetric'),
          Version: Type.Literal('2010-08-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
