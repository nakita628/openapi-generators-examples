import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  UserSchema,
  InputAuthenticationTypeSchema,
  PasswordListInputSchema,
  UserAlreadyExistsFaultSchema,
  UserQuotaExceededFaultSchema,
  DuplicateUserNameFaultSchema,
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

export const actionCreateUserHandler = new Hono()
  .get(
    '/#Action=CreateUser',
    describeRoute({
      operationId: 'GET_CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '480': {
          description: 'UserAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserAlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'UserQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserQuotaExceededFaultSchema)) },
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
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
        '486': {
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
          UserId: Type.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 }),
          UserName: Type.String({ minLength: 1 }),
          Engine: Type.String({ pattern: '[a-zA-Z]*' }),
          Passwords: Type.Optional(Type.Array(StringSchema, { minItems: 1 })),
          AccessString: Type.String({ pattern: '.*\\S.*' }),
          NoPasswordRequired: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          AuthenticationMode: Type.Optional(
            Type.Object(
              {
                Type: Type.Optional(
                  Type.Intersect([
                    InputAuthenticationTypeSchema,
                    Type.Any({
                      description:
                        'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                    }),
                  ]),
                ),
                Passwords: Type.Optional(
                  Type.Intersect([
                    PasswordListInputSchema,
                    Type.Any({
                      description:
                        'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies the authentication mode to use.' },
            ),
          ),
          Action: Type.Literal('CreateUser'),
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
    '/#Action=CreateUser',
    describeRoute({
      operationId: 'POST_CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '480': {
          description: 'UserAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserAlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'UserQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserQuotaExceededFaultSchema)) },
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
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
        '486': {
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
        Type.Object({ Action: Type.Literal('CreateUser'), Version: Type.Literal('2015-02-02') }),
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
