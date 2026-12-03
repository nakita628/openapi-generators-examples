import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  VersionConflictExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagSchema,
  InvalidQueryExceptionSchema,
  CreateFleetMetricResponseSchema,
  AggregationTypeNameSchema,
  AggregationTypeValuesSchema,
  InvalidAggregationExceptionSchema,
  IndexNotReadyExceptionSchema,
  DescribeFleetMetricResponseSchema,
} from '../components'

export const fleetMetricHandler = new Hono()
  .get(
    '/fleet-metric/:metricName',
    describeRoute({
      operationId: 'DescribeFleetMetric',
      description:
        '<p>Gets information about the specified fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeFleetMetric</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeFleetMetricResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateFleetMetric',
      description:
        '<p>Creates a fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateFleetMetric</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateFleetMetricResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '488': {
          description: 'InvalidQueryException',
          content: { 'application/json': { schema: resolver(InvalidQueryExceptionSchema) } },
        },
        '489': {
          description: 'InvalidAggregationException',
          content: { 'application/json': { schema: resolver(InvalidAggregationExceptionSchema) } },
        },
        '490': {
          description: 'IndexNotReadyException',
          content: { 'application/json': { schema: resolver(IndexNotReadyExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'DeleteFleetMetric',
      description:
        '<p>Deletes the specified fleet metric. Returns successfully with no error if the deletion is successful or you specify a fleet metric that doesn\'t exist.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteFleetMetric</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'VersionConflictException',
          content: { 'application/json': { schema: resolver(VersionConflictExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'UpdateFleetMetric',
      description:
        '<p>Updates the data for a fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateFleetMetric</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'InvalidQueryException',
          content: { 'application/json': { schema: resolver(InvalidQueryExceptionSchema) } },
        },
        '487': {
          description: 'InvalidAggregationException',
          content: { 'application/json': { schema: resolver(InvalidAggregationExceptionSchema) } },
        },
        '488': {
          description: 'VersionConflictException',
          content: { 'application/json': { schema: resolver(VersionConflictExceptionSchema) } },
        },
        '489': {
          description: 'IndexNotReadyException',
          content: { 'application/json': { schema: resolver(IndexNotReadyExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    validator(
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
