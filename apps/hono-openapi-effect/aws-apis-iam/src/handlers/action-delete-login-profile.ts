import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  EntityTemporarilyUnmodifiableExceptionSchema,
} from '../components'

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
              schema: resolver(
                Schema.toStandardSchemaV1(EntityTemporarilyUnmodifiableExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          Action: Schema.Literal('DeleteLoginProfile'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
              schema: resolver(
                Schema.toStandardSchemaV1(EntityTemporarilyUnmodifiableExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteLoginProfile'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
