import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryLimitExceededExceptionSchema,
  CreateMicrosoftADResultSchema,
  CreateMicrosoftADRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416CreateMicrosoftAdHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD',
  describeRoute({
    operationId: 'CreateMicrosoftAD',
    description:
      '<p>Creates a Microsoft AD directory in the Amazon Web Services Cloud. For more information, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_microsoft_ad.html">Managed Microsoft AD</a> in the <i>Directory Service Admin Guide</i>.</p> <p>Before you call <i>CreateMicrosoftAD</i>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <i>CreateMicrosoftAD</i> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateMicrosoftADResultSchema)),
          },
        },
      },
      '480': {
        description: 'DirectoryLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryLimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.CreateMicrosoftAD'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateMicrosoftADRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
