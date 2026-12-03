import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
    validator(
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
    validator(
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
    validator(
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
