import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema, AggregationTypeNameSchema, AggregationTypeValuesSchema } from '../components'

export const fleetMetricHandler = new Hono()
  .get(
    '/fleet-metric/:metricName',
    tbValidator(
      'param',
      Type.Object({
        metricName: Type.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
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
  .put(
    '/fleet-metric/:metricName',
    tbValidator(
      'param',
      Type.Object({
        metricName: Type.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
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
    tbValidator(
      'json',
      Type.Object({
        queryString: Type.String({ minLength: 1, description: 'The search query string.' }),
        aggregationType: Type.Object(
          {
            name: Type.Optional(
              Type.Intersect([
                AggregationTypeNameSchema,
                Type.Any({ description: 'The name of the aggregation type.' }),
              ]),
            ),
            values: Type.Optional(
              Type.Intersect([
                AggregationTypeValuesSchema,
                Type.Any({ description: 'A list of the values of aggregation types.' }),
              ]),
            ),
          },
          { description: 'The type of aggregation queries.' },
        ),
        period: Type.Integer({
          minimum: 60,
          maximum: 86400,
          description:
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        }),
        aggregationField: Type.String({ minLength: 1, description: 'The field to aggregate.' }),
        description: Type.Optional(
          Type.String({
            pattern: '[\\p{Graph}\\x20]*',
            maxLength: 1024,
            description: 'The fleet metric description.',
          }),
        ),
        queryVersion: Type.Optional(Type.String({ description: 'The query version.' })),
        indexName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description: 'The name of the index to search.',
          }),
        ),
        unit: Type.Optional(
          Type.Union(
            [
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
            ],
            {
              description:
                'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'Metadata, which can be used to manage the fleet metric.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fleet-metric/:metricName',
    tbValidator(
      'param',
      Type.Object({
        metricName: Type.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expectedVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
  .patch(
    '/fleet-metric/:metricName',
    tbValidator(
      'param',
      Type.Object({
        metricName: Type.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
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
    tbValidator(
      'json',
      Type.Object({
        queryString: Type.Optional(
          Type.String({ minLength: 1, description: 'The search query string.' }),
        ),
        aggregationType: Type.Optional(
          Type.Object(
            {
              name: Type.Optional(
                Type.Intersect([
                  AggregationTypeNameSchema,
                  Type.Any({ description: 'The name of the aggregation type.' }),
                ]),
              ),
              values: Type.Optional(
                Type.Intersect([
                  AggregationTypeValuesSchema,
                  Type.Any({ description: 'A list of the values of aggregation types.' }),
                ]),
              ),
            },
            { description: 'The type of aggregation queries.' },
          ),
        ),
        period: Type.Optional(
          Type.Integer({
            minimum: 60,
            maximum: 86400,
            description:
              'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
          }),
        ),
        aggregationField: Type.Optional(
          Type.String({ minLength: 1, description: 'The field to aggregate.' }),
        ),
        description: Type.Optional(
          Type.String({
            pattern: '[\\p{Graph}\\x20]*',
            maxLength: 1024,
            description: 'The description of the fleet metric.',
          }),
        ),
        queryVersion: Type.Optional(Type.String({ description: 'The version of the query.' })),
        indexName: Type.String({
          pattern: '[a-zA-Z0-9:_-]+',
          minLength: 1,
          maxLength: 128,
          description: 'The name of the index to search.',
        }),
        unit: Type.Optional(
          Type.Union(
            [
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
            ],
            {
              description:
                'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
            },
          ),
        ),
        expectedVersion: Type.Optional(
          Type.Integer({
            description: 'The expected version of the fleet metric record in the registry.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
