import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NoSuchConfigurationRecorderExceptionSchema,
  DescribeConfigurationRecorderStatusResponseSchema,
  DescribeConfigurationRecorderStatusRequestSchema,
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

export const xAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus',
    describeRoute({
      operationId: 'DescribeConfigurationRecorderStatus',
      description:
        '<p>Returns the current status of the specified configuration recorder as well as the status of the last recording event for the recorder. If a configuration recorder is not specified, this action returns the status of all configuration recorders associated with the account.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account. For a detailed status of recording events over time, add your Config events to Amazon CloudWatch metrics and use CloudWatch metrics.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeConfigurationRecorderStatusResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NoSuchConfigurationRecorderException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoSuchConfigurationRecorderExceptionSchema)),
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
          'x-amz-target': Type.Literal('StarlingDoveService.DescribeConfigurationRecorderStatus'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DescribeConfigurationRecorderStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
