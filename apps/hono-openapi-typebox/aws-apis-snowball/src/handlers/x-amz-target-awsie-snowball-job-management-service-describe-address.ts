import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidResourceExceptionSchema,
  DescribeAddressResultSchema,
  DescribeAddressRequestSchema,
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

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeAddressHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
  describeRoute({
    operationId: 'DescribeAddress',
    description:
      'Takes an <code>AddressId</code> and returns specific details about that address in the form of an <code>Address</code> object.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DescribeAddressResultSchema)) },
        },
      },
      '480': {
        description: 'InvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResourceExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSIESnowballJobManagementService.DescribeAddress'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DescribeAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
