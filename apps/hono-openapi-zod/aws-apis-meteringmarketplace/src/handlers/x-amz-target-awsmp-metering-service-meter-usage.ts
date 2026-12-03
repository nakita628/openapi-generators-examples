import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidProductCodeExceptionSchema,
  InvalidUsageDimensionExceptionSchema,
  InvalidTagExceptionSchema,
  InvalidUsageAllocationsExceptionSchema,
  TimestampOutOfBoundsExceptionSchema,
  ThrottlingExceptionSchema,
  MeterUsageResultSchema,
  MeterUsageRequestSchema,
  InvalidEndpointRegionExceptionSchema,
  DuplicateRequestExceptionSchema,
  CustomerNotEntitledExceptionSchema,
} from '../components'

export const xAmzTargetAwsmpMeteringServiceMeterUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.MeterUsage',
  describeRoute({
    operationId: 'MeterUsage',
    description:
      "<p>API to emit metering records. For identical requests, the API is idempotent. It simply returns the metering record ID.</p> <p> <code>MeterUsage</code> is authenticated on the buyer's AWS account using credentials from the EC2 instance, ECS task, or EKS pod.</p> <p> <code>MeterUsage</code> can optionally include multiple usage allocations, to provide customers with usage data split into buckets by tags that you define (or allow the customer to define).</p> <p>Usage records are expected to be submitted as quickly as possible after the event that is being recorded, and are not accepted more than 6 hours after the event.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(MeterUsageResultSchema) } },
      },
      '480': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidProductCodeException',
        content: { 'application/json': { schema: resolver(InvalidProductCodeExceptionSchema) } },
      },
      '482': {
        description: 'InvalidUsageDimensionException',
        content: { 'application/json': { schema: resolver(InvalidUsageDimensionExceptionSchema) } },
      },
      '483': {
        description: 'InvalidTagException',
        content: { 'application/json': { schema: resolver(InvalidTagExceptionSchema) } },
      },
      '484': {
        description: 'InvalidUsageAllocationsException',
        content: {
          'application/json': { schema: resolver(InvalidUsageAllocationsExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidEndpointRegionException',
        content: { 'application/json': { schema: resolver(InvalidEndpointRegionExceptionSchema) } },
      },
      '486': {
        description: 'TimestampOutOfBoundsException',
        content: { 'application/json': { schema: resolver(TimestampOutOfBoundsExceptionSchema) } },
      },
      '487': {
        description: 'DuplicateRequestException',
        content: { 'application/json': { schema: resolver(DuplicateRequestExceptionSchema) } },
      },
      '488': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '489': {
        description: 'CustomerNotEntitledException',
        content: { 'application/json': { schema: resolver(CustomerNotEntitledExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AWSMPMeteringService.MeterUsage'),
    }),
  ),
  validator('json', MeterUsageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
