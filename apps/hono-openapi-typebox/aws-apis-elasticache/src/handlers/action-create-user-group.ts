import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  UserNotFoundFaultSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  DuplicateUserNameFaultSchema,
  UserGroupSchema,
  UserIdSchema,
  UserGroupAlreadyExistsFaultSchema,
  DefaultUserRequiredSchema,
  UserGroupQuotaExceededFaultSchema,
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

export const actionCreateUserGroupHandler = new Hono()
  .get(
    '/#Action=CreateUserGroup',
    describeRoute({
      operationId: 'GET_CreateUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupSchema)) } },
        },
        '480': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DuplicateUserNameFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateUserNameFaultSchema)) },
          },
        },
        '482': {
          description: 'UserGroupAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupAlreadyExistsFaultSchema)) },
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
          description: 'UserGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupQuotaExceededFaultSchema)) },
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
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UserGroupId: Type.String(),
          Engine: Type.String({ pattern: '[a-zA-Z]*' }),
          UserIds: Type.Optional(Type.Array(UserIdSchema, { minItems: 1 })),
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          Action: Type.Literal('CreateUserGroup'),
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
    '/#Action=CreateUserGroup',
    describeRoute({
      operationId: 'POST_CreateUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupSchema)) } },
        },
        '480': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DuplicateUserNameFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DuplicateUserNameFaultSchema)) },
          },
        },
        '482': {
          description: 'UserGroupAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupAlreadyExistsFaultSchema)) },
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
          description: 'UserGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserGroupQuotaExceededFaultSchema)) },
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
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateUserGroup'),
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
