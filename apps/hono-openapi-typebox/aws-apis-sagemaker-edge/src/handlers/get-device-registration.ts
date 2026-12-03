import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InternalServiceExceptionSchema, GetDeviceRegistrationResultSchema } from '../components'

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

export const getDeviceRegistrationHandler = new Hono().post(
  '/GetDeviceRegistration',
  describeRoute({
    operationId: 'GetDeviceRegistration',
    description: 'Use to check if a device is registered with SageMaker Edge Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetDeviceRegistrationResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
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
        DeviceName: Type.String({
          pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
          minLength: 1,
          maxLength: 63,
          description:
            'The unique name of the device you want to get the registration status from.',
        }),
        DeviceFleetName: Type.String({
          pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
          minLength: 1,
          maxLength: 63,
          description: 'The name of the fleet that the device belongs to.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
