import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LimitExceededExceptionSchema,
  UnknownSubscriptionExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetAnomalySubscriptionsResponseSchema,
  GetAnomalySubscriptionsRequestSchema,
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

export const xAmzTargetAwsInsightsIndexServiceGetAnomalySubscriptionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
  describeRoute({
    operationId: 'GetAnomalySubscriptions',
    description:
      'Retrieves the cost anomaly subscription objects for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetAnomalySubscriptionsResponseSchema)),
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
        description: 'UnknownSubscriptionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnknownSubscriptionExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSInsightsIndexService.GetAnomalySubscriptions'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetAnomalySubscriptionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
