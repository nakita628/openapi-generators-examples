import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  SNSConfigurationSchema,
  LambdaConfigurationSchema,
  MetricNameListSchema,
  DimensionFilterListSchema,
  UpdateAlertResponseSchema,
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

export const updateAlertHandler = new Hono().post(
  '/UpdateAlert',
  describeRoute({
    operationId: 'UpdateAlert',
    description: 'Make changes to an existing alert.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateAlertResponseSchema)) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        AlertArn: Type.String({
          pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
          maxLength: 256,
          description: 'The ARN of the alert to update.',
        }),
        AlertDescription: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            maxLength: 256,
            description: 'A description of the alert.',
          }),
        ),
        AlertSensitivityThreshold: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
          }),
        ),
        Action: Type.Optional(
          Type.Object(
            {
              SNSConfiguration: Type.Optional(
                Type.Intersect([
                  SNSConfigurationSchema,
                  Type.Any({ description: 'A configuration for an Amazon SNS channel.' }),
                ]),
              ),
              LambdaConfiguration: Type.Optional(
                Type.Intersect([
                  LambdaConfigurationSchema,
                  Type.Any({ description: 'A configuration for an AWS Lambda channel.' }),
                ]),
              ),
            },
            {
              description:
                'A configuration that specifies the action to perform when anomalies are detected.',
            },
          ),
        ),
        AlertFilters: Type.Optional(
          Type.Object(
            {
              MetricList: Type.Optional(
                Type.Intersect([
                  MetricNameListSchema,
                  Type.Any({
                    description: 'The list of measures that you want to get alerts for.',
                  }),
                ]),
              ),
              DimensionFilterList: Type.Optional(
                Type.Intersect([
                  DimensionFilterListSchema,
                  Type.Any({
                    description:
                      'The list of DimensionFilter objects that are used for dimension-based filtering.',
                  }),
                ]),
              ),
            },
            { description: 'The configuration of the alert filters.' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
