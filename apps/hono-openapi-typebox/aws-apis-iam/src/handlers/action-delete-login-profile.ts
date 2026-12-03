import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  EntityTemporarilyUnmodifiableExceptionSchema,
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

export const actionDeleteLoginProfileHandler = new Hono()
  .get(
    '/#Action=DeleteLoginProfile',
    describeRoute({
      operationId: 'GET_DeleteLoginProfile',
      description:
        '<p>Deletes the password for the specified IAM user, For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_admin-change-user.html">Managing passwords for IAM users</a>.</p> <p>You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to delete a password for any IAM user. You can use <a>ChangePassword</a> to update, but not delete, your own password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <important> <p>Deleting a user\'s password does not prevent a user from accessing Amazon Web Services through the command line interface or the API. To prevent all user access, you must also either make any access keys inactive or delete them. For more information about making keys inactive or deleting them, see <a>UpdateAccessKey</a> and <a>DeleteAccessKey</a>.</p> </important>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityTemporarilyUnmodifiableException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityTemporarilyUnmodifiableExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchEntityExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UserName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
          Action: Type.Literal('DeleteLoginProfile'),
          Version: Type.Literal('2010-05-08'),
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
    '/#Action=DeleteLoginProfile',
    describeRoute({
      operationId: 'POST_DeleteLoginProfile',
      description:
        '<p>Deletes the password for the specified IAM user, For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_admin-change-user.html">Managing passwords for IAM users</a>.</p> <p>You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to delete a password for any IAM user. You can use <a>ChangePassword</a> to update, but not delete, your own password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <important> <p>Deleting a user\'s password does not prevent a user from accessing Amazon Web Services through the command line interface or the API. To prevent all user access, you must also either make any access keys inactive or delete them. For more information about making keys inactive or deleting them, see <a>UpdateAccessKey</a> and <a>DeleteAccessKey</a>.</p> </important>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityTemporarilyUnmodifiableException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityTemporarilyUnmodifiableExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchEntityExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeleteLoginProfile'),
          Version: Type.Literal('2010-05-08'),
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
