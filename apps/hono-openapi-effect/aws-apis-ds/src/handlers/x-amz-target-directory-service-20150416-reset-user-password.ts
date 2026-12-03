import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  ResetUserPasswordResultSchema,
  ResetUserPasswordRequestSchema,
  UserDoesNotExistExceptionSchema,
  InvalidPasswordExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416ResetUserPasswordHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ResetUserPassword',
  describeRoute({
    operationId: 'ResetUserPassword',
    description:
      '<p>Resets the password for any user in your Managed Microsoft AD or Simple AD directory.</p> <p>You can reset the password for any user in your directory with the following exceptions:</p> <ul> <li> <p>For Simple AD, you cannot reset the password for any user that is a member of either the <b>Domain Admins</b> or <b>Enterprise Admins</b> group except for the administrator user.</p> </li> <li> <p>For Managed Microsoft AD, you can only reset the password for a user that is in an OU based off of the NetBIOS name that you typed when you created your directory. For example, you cannot reset the password for a user in the <b>Amazon Web Services Reserved</b> OU. For more information about the OU structure for an Managed Microsoft AD directory, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_getting_started_what_gets_created.html">What Gets Created</a> in the <i>Directory Service Administration Guide</i>.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResetUserPasswordResultSchema)),
          },
        },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UserDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UserDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidPasswordException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPasswordExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'EntityDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityDoesNotExistExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.ResetUserPassword'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ResetUserPasswordRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
