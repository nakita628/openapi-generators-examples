import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchMeterUsageResultSchema,
  BatchMeterUsageRequestSchema,
  InternalServiceErrorExceptionSchema,
  InvalidProductCodeExceptionSchema,
  InvalidUsageDimensionExceptionSchema,
  InvalidTagExceptionSchema,
  InvalidUsageAllocationsExceptionSchema,
  InvalidCustomerIdentifierExceptionSchema,
  TimestampOutOfBoundsExceptionSchema,
  ThrottlingExceptionSchema,
  DisabledApiExceptionSchema,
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

export const xAmzTargetAwsmpMeteringServiceBatchMeterUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage',
  describeRoute({
    operationId: 'BatchMeterUsage',
    description:
      '<p> <code>BatchMeterUsage</code> is called from a SaaS application listed on AWS Marketplace to post metering records for a set of customers.</p> <p>For identical requests, the API is idempotent; requests can be retried with the same records or a subset of the input records.</p> <p>Every request to <code>BatchMeterUsage</code> is for one product. If you need to meter usage for multiple products, you must make multiple calls to <code>BatchMeterUsage</code>.</p> <p>Usage records are expected to be submitted as quickly as possible after the event that is being recorded, and are not accepted more than 6 hours after the event.</p> <p> <code>BatchMeterUsage</code> can process up to 25 <code>UsageRecords</code> at a time.</p> <p>A <code>UsageRecord</code> can optionally include multiple usage allocations, to provide customers with usage data split into buckets by tags that you define (or allow the customer to define).</p> <p> <code>BatchMeterUsage</code> returns a list of <code>UsageRecordResult</code> objects, showing the result for each <code>UsageRecord</code>, as well as a list of <code>UnprocessedRecords</code>, indicating errors in the service side that you should retry.</p> <p> <code>BatchMeterUsage</code> requests must be less than 1MB in size.</p> <note> <p>For an example of using <code>BatchMeterUsage</code>, see <a href="https://docs.aws.amazon.com/marketplace/latest/userguide/saas-code-examples.html#saas-batchmeterusage-example"> BatchMeterUsage code example</a> in the <i>AWS Marketplace Seller Guide</i>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BatchMeterUsageResultSchema)) },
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
        description: 'InvalidCustomerIdentifierException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCustomerIdentifierExceptionSchema)),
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
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '488': {
        description: 'DisabledApiException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DisabledApiExceptionSchema)) },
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
        'x-amz-target': Type.Literal('AWSMPMeteringService.BatchMeterUsage'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(BatchMeterUsageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
