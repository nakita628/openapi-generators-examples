import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const xAmzTargetAwsmpMeteringServiceMeterUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.MeterUsage',
  describeRoute({
    operationId: 'MeterUsage',
    description:
      "<p>API to emit metering records. For identical requests, the API is idempotent. It simply returns the metering record ID.</p> <p> <code>MeterUsage</code> is authenticated on the buyer's AWS account using credentials from the EC2 instance, ECS task, or EKS pod.</p> <p> <code>MeterUsage</code> can optionally include multiple usage allocations, to provide customers with usage data split into buckets by tags that you define (or allow the customer to define).</p> <p>Usage records are expected to be submitted as quickly as possible after the event that is being recorded, and are not accepted more than 6 hours after the event.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(MeterUsageResultSchema)) },
        },
      },
      '480': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidProductCodeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidProductCodeExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidUsageDimensionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidUsageDimensionExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidTagException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTagExceptionSchema)) },
        },
      },
      '484': {
        description: 'InvalidUsageAllocationsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidUsageAllocationsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidEndpointRegionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidEndpointRegionExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'TimestampOutOfBoundsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TimestampOutOfBoundsExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'DuplicateRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DuplicateRequestExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '489': {
        description: 'CustomerNotEntitledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CustomerNotEntitledExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Type.Literal('AWSMPMeteringService.MeterUsage'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(MeterUsageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
