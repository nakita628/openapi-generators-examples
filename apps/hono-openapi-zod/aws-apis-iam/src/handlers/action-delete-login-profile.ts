import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'text/xml': { schema: resolver(EntityTemporarilyUnmodifiableExceptionSchema) },
          },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        Action: z.literal('DeleteLoginProfile'),
        Version: z.literal('2010-05-08'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'text/xml': { schema: resolver(EntityTemporarilyUnmodifiableExceptionSchema) },
          },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteLoginProfile'), Version: z.literal('2010-05-08') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
