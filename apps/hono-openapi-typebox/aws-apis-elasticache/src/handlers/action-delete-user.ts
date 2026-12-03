import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  UserSchema,
  InvalidUserStateFaultSchema,
  DefaultUserAssociatedToUserGroupFaultSchema,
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

export const actionDeleteUserHandler = new Hono()
  .get(
    '/#Action=DeleteUser',
    describeRoute({
      operationId: 'GET_DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '480': {
          description: 'InvalidUserStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUserStateFaultSchema)) },
          },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DefaultUserAssociatedToUserGroupFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DefaultUserAssociatedToUserGroupFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UserId: Type.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }),
          Action: Type.Literal('DeleteUser'),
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
    '/#Action=DeleteUser',
    describeRoute({
      operationId: 'POST_DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '480': {
          description: 'InvalidUserStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUserStateFaultSchema)) },
          },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DefaultUserAssociatedToUserGroupFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DefaultUserAssociatedToUserGroupFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('DeleteUser'), Version: Type.Literal('2015-02-02') }),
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
