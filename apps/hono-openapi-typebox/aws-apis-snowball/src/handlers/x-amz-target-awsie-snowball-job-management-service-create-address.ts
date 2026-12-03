import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateAddressResultSchema,
  CreateAddressRequestSchema,
  InvalidAddressExceptionSchema,
  UnsupportedAddressExceptionSchema,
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

export const xAmzTargetAwsieSnowballJobManagementServiceCreateAddressHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
  describeRoute({
    operationId: 'CreateAddress',
    description:
      'Creates an address for a Snow device to be shipped to. In most regions, addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. If the address is invalid or unsupported, then an exception is thrown.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateAddressResultSchema)) },
        },
      },
      '480': {
        description: 'InvalidAddressException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAddressExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UnsupportedAddressException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedAddressExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSIESnowballJobManagementService.CreateAddress'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
