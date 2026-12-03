import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, AggregationTypeNameSchema, AggregationTypeValuesSchema } from '../components'

export const fleetMetricHandler = new Hono()
  .get(
    '/fleet-metric/:metricName',
    sValidator(
      'param',
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fleet-metric/:metricName',
    sValidator(
      'param',
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        queryString: z.string().min(1).meta({ description: 'The search query string.' }),
        aggregationType: z
          .object({
            name: z
              .intersection(
                AggregationTypeNameSchema,
                z.any().meta({ description: 'The name of the aggregation type.' }),
              )
              .exactOptional(),
            values: z
              .intersection(
                AggregationTypeValuesSchema,
                z.any().meta({ description: 'A list of the values of aggregation types.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The type of aggregation queries.' }),
        period: z
          .int()
          .min(60)
          .max(86400)
          .meta({
            description:
              'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
          }),
        aggregationField: z.string().min(1).meta({ description: 'The field to aggregate.' }),
        description: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1024)
          .meta({ description: 'The fleet metric description.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' })
          .exactOptional(),
        unit: z
          .enum([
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
          ])
          .meta({
            description:
              'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata, which can be used to manage the fleet metric.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fleet-metric/:metricName',
    sValidator(
      'param',
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fleet-metric/:metricName',
    sValidator(
      'param',
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        queryString: z
          .string()
          .min(1)
          .meta({ description: 'The search query string.' })
          .exactOptional(),
        aggregationType: z
          .object({
            name: z
              .intersection(
                AggregationTypeNameSchema,
                z.any().meta({ description: 'The name of the aggregation type.' }),
              )
              .exactOptional(),
            values: z
              .intersection(
                AggregationTypeValuesSchema,
                z.any().meta({ description: 'A list of the values of aggregation types.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The type of aggregation queries.' })
          .exactOptional(),
        period: z
          .int()
          .min(60)
          .max(86400)
          .meta({
            description:
              'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
          })
          .exactOptional(),
        aggregationField: z
          .string()
          .min(1)
          .meta({ description: 'The field to aggregate.' })
          .exactOptional(),
        description: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1024)
          .meta({ description: 'The description of the fleet metric.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The version of the query.' }).exactOptional(),
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' }),
        unit: z
          .enum([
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
          ])
          .meta({
            description:
              'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
          })
          .exactOptional(),
        expectedVersion: z
          .int()
          .meta({ description: 'The expected version of the fleet metric record in the registry.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
