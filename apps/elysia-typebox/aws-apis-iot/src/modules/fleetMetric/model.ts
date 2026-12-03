import { t, type UnwrapSchema } from 'elysia'
import {
  AggregationTypeNameSchema,
  AggregationTypeValuesSchema,
  TagSchema,
} from '../../components/schemas'

export const FleetMetricModel = {
  DescribeFleetMetricParams: t.Object({
    metricName: t.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeFleetMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFleetMetricParams: t.Object({
    metricName: t.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
  }),
  CreateFleetMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFleetMetricBody: t.Object({
    queryString: t.String({ minLength: 1, description: 'The search query string.' }),
    aggregationType: t.Object(
      {
        name: t.Optional(t.Intersect([AggregationTypeNameSchema, t.Unknown()])),
        values: t.Optional(t.Intersect([AggregationTypeValuesSchema, t.Unknown()])),
      },
      { description: 'The type of aggregation queries.' },
    ),
    period: t.Integer({
      minimum: 60,
      maximum: 86400,
      description:
        'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
    }),
    aggregationField: t.String({ minLength: 1, description: 'The field to aggregate.' }),
    description: t.Optional(
      t.String({
        pattern: '[\\p{Graph}\\x20]*',
        maxLength: 1024,
        description: 'The fleet metric description.',
      }),
    ),
    queryVersion: t.Optional(t.String({ description: 'The query version.' })),
    indexName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the index to search.',
      }),
    ),
    unit: t.Optional(
      t.UnionEnum(
        [
          'Seconds',
          'Microseconds',
          'Milliseconds',
          'Bytes',
          'Kilobytes',
          'Megabytes',
          'Gigabytes',
          'Terabytes',
          'Bits',
          'Kilobits',
          'Megabits',
          'Gigabits',
          'Terabits',
          'Percent',
          'Count',
          'Bytes/Second',
          'Kilobytes/Second',
          'Megabytes/Second',
          'Gigabytes/Second',
          'Terabytes/Second',
          'Bits/Second',
          'Kilobits/Second',
          'Megabits/Second',
          'Gigabits/Second',
          'Terabits/Second',
          'Count/Second',
          'None',
        ],
        {
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
          default: undefined,
        },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description: 'Metadata, which can be used to manage the fleet metric.',
      }),
    ),
  }),
  DeleteFleetMetricParams: t.Object({
    metricName: t.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteFleetMetricQuery: t.Object({
    expectedVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeleteFleetMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFleetMetricParams: t.Object({
    metricName: t.String({ pattern: '[a-zA-Z0-9_\\-\\.]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateFleetMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFleetMetricBody: t.Object({
    queryString: t.Optional(t.String({ minLength: 1, description: 'The search query string.' })),
    aggregationType: t.Optional(
      t.Object(
        {
          name: t.Optional(t.Intersect([AggregationTypeNameSchema, t.Unknown()])),
          values: t.Optional(t.Intersect([AggregationTypeValuesSchema, t.Unknown()])),
        },
        { description: 'The type of aggregation queries.' },
      ),
    ),
    period: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 86400,
        description:
          'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      }),
    ),
    aggregationField: t.Optional(
      t.String({ minLength: 1, description: 'The field to aggregate.' }),
    ),
    description: t.Optional(
      t.String({
        pattern: '[\\p{Graph}\\x20]*',
        maxLength: 1024,
        description: 'The description of the fleet metric.',
      }),
    ),
    queryVersion: t.Optional(t.String({ description: 'The version of the query.' })),
    indexName: t.String({
      pattern: '[a-zA-Z0-9:_-]+',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the index to search.',
    }),
    unit: t.Optional(
      t.UnionEnum(
        [
          'Seconds',
          'Microseconds',
          'Milliseconds',
          'Bytes',
          'Kilobytes',
          'Megabytes',
          'Gigabytes',
          'Terabytes',
          'Bits',
          'Kilobits',
          'Megabits',
          'Gigabits',
          'Terabits',
          'Percent',
          'Count',
          'Bytes/Second',
          'Kilobytes/Second',
          'Megabytes/Second',
          'Gigabytes/Second',
          'Terabytes/Second',
          'Bits/Second',
          'Kilobits/Second',
          'Megabits/Second',
          'Gigabits/Second',
          'Terabits/Second',
          'Count/Second',
          'None',
        ],
        {
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
          default: undefined,
        },
      ),
    ),
    expectedVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The expected version of the fleet metric record in the registry.',
      }),
    ),
  }),
} as const

export type FleetMetricModel = {
  [k in keyof typeof FleetMetricModel]: UnwrapSchema<(typeof FleetMetricModel)[k]>
}
