import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  DirectoryAlreadySharedExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  AccessDeniedExceptionSchema,
  ShareDirectoryResultSchema,
  ShareDirectoryRequestSchema,
  InvalidTargetExceptionSchema,
  ShareLimitExceededExceptionSchema,
  OrganizationsExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416ShareDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ShareDirectory',
  describeRoute({
    operationId: 'ShareDirectory',
    description:
      '<p>Shares a specified directory (<code>DirectoryId</code>) in your Amazon Web Services account (directory owner) with another Amazon Web Services account (directory consumer). With this operation you can use your directory from any Amazon Web Services account and from any Amazon VPC within an Amazon Web Services Region.</p> <p>When you share your Managed Microsoft AD directory, Directory Service creates a shared directory in the directory consumer account. This shared directory contains the metadata to provide access to the directory within the directory owner account. The shared directory is visible in all VPCs in the directory consumer account.</p> <p>The <code>ShareMethod</code> parameter determines whether the specified directory can be shared between Amazon Web Services accounts inside the same Amazon Web Services organization (<code>ORGANIZATIONS</code>). It also determines whether you can share the directory with any other Amazon Web Services account either inside or outside of the organization (<code>HANDSHAKE</code>).</p> <p>The <code>ShareNotes</code> parameter is only used when <code>HANDSHAKE</code> is called, which sends a directory sharing request to the directory consumer. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ShareDirectoryResultSchema)),
          },
        },
      },
      '480': {
        description: 'DirectoryAlreadySharedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryAlreadySharedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'EntityDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidTargetException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ShareLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ShareLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OrganizationsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationsExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
          },
        },
      },
      '489': {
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.ShareDirectory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ShareDirectoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
