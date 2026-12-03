import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema, AggregationTypeNameSchema, AggregationTypeValuesSchema } from '../components'

export const fleetMetricHandler = new Hono()
  .get(
    '/fleet-metric/:metricName',
    sValidator(
      'param',
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_\-\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fleet-metric/:metricName',
    sValidator(
      'param',
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_\-\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationType: v.pipe(
          v.partial(
            v.object({
              name: v.intersect([
                AggregationTypeNameSchema,
                v.pipe(v.any(), v.description('The name of the aggregation type.')),
              ]),
              values: v.intersect([
                AggregationTypeValuesSchema,
                v.pipe(v.any(), v.description('A list of the values of aggregation types.')),
              ]),
            }),
          ),
          v.description('The type of aggregation queries.'),
        ),
        period: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
          v.description(
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
          ),
        ),
        aggregationField: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The field to aggregate.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1024)),
            v.description('The fleet metric description.'),
          ),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata, which can be used to manage the fleet metric.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fleet-metric/:metricName',
    sValidator(
      'param',
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_\-\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expectedVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fleet-metric/:metricName',
    sValidator(
      'param',
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_\-\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        queryString: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The search query string.')),
        ),
        aggregationType: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  AggregationTypeNameSchema,
                  v.pipe(v.any(), v.description('The name of the aggregation type.')),
                ]),
                values: v.intersect([
                  AggregationTypeValuesSchema,
                  v.pipe(v.any(), v.description('A list of the values of aggregation types.')),
                ]),
              }),
            ),
            v.description('The type of aggregation queries.'),
          ),
        ),
        period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
            v.description(
              'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
            ),
          ),
        ),
        aggregationField: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The field to aggregate.')),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1024)),
            v.description('The description of the fleet metric.'),
          ),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The version of the query.'))),
        indexName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the index to search.'),
        ),
        unit: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
            ),
          ),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The expected version of the fleet metric record in the registry.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
