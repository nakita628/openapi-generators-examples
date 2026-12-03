import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserNotFoundFaultSchema,
  UserGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidUserGroupStateFaultSchema,
  DuplicateUserNameFaultSchema,
  UserGroupSchema,
  UserIdSchema,
  DefaultUserRequiredSchema,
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

export const actionModifyUserGroupHandler = new Hono()
  .get(
    '/#Action=ModifyUserGroup',
    describeRoute({
      operationId: 'GET_ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupSchema)) } },
        },
        '480': {
          description: 'UserGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DuplicateUserNameFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateUserNameFaultSchema)) },
          },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'DefaultUserRequired',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DefaultUserRequiredSchema)) },
          },
        },
        '485': {
          description: 'InvalidUserGroupStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUserGroupStateFaultSchema)) },
          },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UserGroupId: Type.String(),
          UserIdsToAdd: Type.Optional(Type.Array(UserIdSchema, { minItems: 1 })),
          UserIdsToRemove: Type.Optional(Type.Array(UserIdSchema, { minItems: 1 })),
          Action: Type.Literal('ModifyUserGroup'),
          Version: Type.Literal('2015-02-02'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyUserGroup',
    describeRoute({
      operationId: 'POST_ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupSchema)) } },
        },
        '480': {
          description: 'UserGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DuplicateUserNameFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateUserNameFaultSchema)) },
          },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'DefaultUserRequired',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DefaultUserRequiredSchema)) },
          },
        },
        '485': {
          description: 'InvalidUserGroupStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUserGroupStateFaultSchema)) },
          },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyUserGroup'),
          Version: Type.Literal('2015-02-02'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
