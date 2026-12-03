import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  RegisterOnPremisesInstanceInputSchema,
  InstanceNameAlreadyRegisteredExceptionSchema,
  IamArnRequiredExceptionSchema,
  IamSessionArnAlreadyRegisteredExceptionSchema,
  IamUserArnAlreadyRegisteredExceptionSchema,
  IamUserArnRequiredExceptionSchema,
  InvalidIamSessionArnExceptionSchema,
  InvalidIamUserArnExceptionSchema,
  MultipleIamArnsProvidedExceptionSchema,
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

export const xAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RegisterOnPremisesInstance',
  describeRoute({
    operationId: 'RegisterOnPremisesInstance',
    description:
      '<p>Registers an on-premises instance.</p> <note> <p>Only one IAM ARN (an IAM session ARN or IAM user ARN) is supported in the request. You cannot use both.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InstanceNameAlreadyRegisteredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstanceNameAlreadyRegisteredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'IamArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IamArnRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'IamSessionArnAlreadyRegisteredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IamSessionArnAlreadyRegisteredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'IamUserArnAlreadyRegisteredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IamUserArnAlreadyRegisteredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InstanceNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstanceNameRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'IamUserArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IamUserArnRequiredExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidInstanceNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInstanceNameExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidIamSessionArnException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidIamSessionArnExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidIamUserArnException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidIamUserArnExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'MultipleIamArnsProvidedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MultipleIamArnsProvidedExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.RegisterOnPremisesInstance'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(RegisterOnPremisesInstanceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
