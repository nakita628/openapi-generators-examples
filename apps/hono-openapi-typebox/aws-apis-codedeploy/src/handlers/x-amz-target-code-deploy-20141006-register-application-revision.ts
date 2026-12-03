import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  RevisionRequiredExceptionSchema,
  InvalidRevisionExceptionSchema,
  DescriptionTooLongExceptionSchema,
  RegisterApplicationRevisionInputSchema,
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

export const xAmzTargetCodeDeploy20141006RegisterApplicationRevisionHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RegisterApplicationRevision',
  describeRoute({
    operationId: 'RegisterApplicationRevision',
    description: 'Registers with CodeDeploy a revision for the specified application.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DescriptionTooLongException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescriptionTooLongExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RevisionRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RevisionRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidRevisionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRevisionExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.RegisterApplicationRevision'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(RegisterApplicationRevisionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
