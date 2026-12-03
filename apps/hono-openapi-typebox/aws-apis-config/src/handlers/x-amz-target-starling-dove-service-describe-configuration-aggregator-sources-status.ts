import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NoSuchConfigurationAggregatorExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeConfigurationAggregatorSourcesStatusResponseSchema,
  DescribeConfigurationAggregatorSourcesStatusRequestSchema,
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

export const xAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus',
    describeRoute({
      operationId: 'DescribeConfigurationAggregatorSourcesStatus',
      description:
        'Returns status information for sources within an aggregator. The status includes information about the last time Config verified authorization between the source account and an aggregator account. In case of a failure, the status contains the related error code or message. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeConfigurationAggregatorSourcesStatusResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NoSuchConfigurationAggregatorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoSuchConfigurationAggregatorExceptionSchema)),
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
        '483': {
          description: 'InvalidLimitException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidLimitExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Limit: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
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
          'x-amz-target': Type.Literal(
            'StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus',
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(DescribeConfigurationAggregatorSourcesStatusRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
