import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  NameAvailabilityExceptionSchema,
  CreateGroupResponseSchema,
  CreateGroupRequestSchema,
  ReservedNameExceptionSchema,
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

export const xAmzTargetWorkMailServiceCreateGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateGroup',
  describeRoute({
    operationId: 'CreateGroup',
    description:
      'Creates a group that can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateGroupResponseSchema)) },
        },
      },
      '480': {
        description: 'DirectoryServiceAuthenticationFailedException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(DirectoryServiceAuthenticationFailedExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'DirectoryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NameAvailabilityException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NameAvailabilityExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ReservedNameException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ReservedNameExceptionSchema)) },
        },
      },
      '487': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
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
        'x-amz-target': Type.Literal('WorkMailService.CreateGroup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
