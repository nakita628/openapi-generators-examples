import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetCostAndUsageResponseSchema,
  GetCostAndUsageRequestSchema,
  BillExpirationExceptionSchema,
  DataUnavailableExceptionSchema,
  RequestChangedExceptionSchema,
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

export const xAmzTargetAwsInsightsIndexServiceGetCostAndUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
  describeRoute({
    operationId: 'GetCostAndUsage',
    description:
      '<p>Retrieves cost and usage metrics for your account. You can specify which cost and usage-related metric that you want the request to return. For example, you can specify <code>BlendedCosts</code> or <code>UsageQuantity</code>. You can also filter and group your data by various dimensions, such as <code>SERVICE</code> or <code>AZ</code>, in a specific time range. For a complete list of valid dimensions, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetDimensionValues.html">GetDimensionValues</a> operation. Management account in an organization in Organizations have access to all member accounts.</p> <p>For information about filter limitations, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-limits.html">Quotas and restrictions</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetCostAndUsageResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'BillExpirationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BillExpirationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DataUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DataUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RequestChangedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RequestChangedExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSInsightsIndexService.GetCostAndUsage'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetCostAndUsageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
