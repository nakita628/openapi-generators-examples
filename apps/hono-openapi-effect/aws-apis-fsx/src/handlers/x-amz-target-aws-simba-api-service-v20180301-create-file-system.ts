import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  InvalidNetworkSettingsSchema,
  InvalidPerUnitStorageThroughputSchema,
  CreateFileSystemResponseSchema,
  CreateFileSystemRequestSchema,
  ActiveDirectoryErrorSchema,
  InvalidImportPathSchema,
  InvalidExportPathSchema,
  MissingFileSystemConfigurationSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateFileSystemHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateFileSystem',
  describeRoute({
    operationId: 'CreateFileSystem',
    description:
      "<p>Creates a new, empty Amazon FSx file system. You can create the following supported Amazon FSx file systems using the <code>CreateFileSystem</code> API operation:</p> <ul> <li> <p>Amazon FSx for Lustre</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul> <p>This operation requires a client request token in the request that Amazon FSx uses to ensure idempotent creation. This means that calling the operation multiple times with the same client request token has no effect. By using the idempotent operation, you can retry a <code>CreateFileSystem</code> operation without the risk of creating an extra file system. This approach can be useful when an initial call fails in a way that makes it unclear whether a file system was created. Examples are if a transport level timeout occurred, or your connection was reset. If you use the same client request token and the initial call created a file system, the client receives success as long as the parameters are the same.</p> <p>If a file system with the specified client request token exists and the parameters match, <code>CreateFileSystem</code> returns the description of the existing file system. If a file system with the specified client request token exists and the parameters don't match, this call returns <code>IncompatibleParameterError</code>. If a file system with the specified client request token doesn't exist, <code>CreateFileSystem</code> does the following: </p> <ul> <li> <p>Creates a new, empty Amazon FSx file system with an assigned ID, and an initial lifecycle state of <code>CREATING</code>.</p> </li> <li> <p>Returns the description of the file system in JSON format.</p> </li> </ul> <note> <p>The <code>CreateFileSystem</code> call returns while the file system's lifecycle state is still <code>CREATING</code>. You can check the file-system creation status by calling the <a href=\"https://docs.aws.amazon.com/fsx/latest/APIReference/API_DescribeFileSystems.html\">DescribeFileSystems</a> operation, which returns the file system state along with other information.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateFileSystemResponseSchema)),
          },
        },
      },
      '480': {
        description: 'BadRequest',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
        },
      },
      '481': {
        description: 'ActiveDirectoryError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ActiveDirectoryErrorSchema)),
          },
        },
      },
      '482': {
        description: 'IncompatibleParameterError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidImportPath',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidImportPathSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidExportPath',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidExportPathSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidNetworkSettings',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNetworkSettingsSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidPerUnitStorageThroughput',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPerUnitStorageThroughputSchema)),
          },
        },
      },
      '487': {
        description: 'ServiceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLimitExceededSchema)),
          },
        },
      },
      '488': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '489': {
        description: 'MissingFileSystemConfiguration',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MissingFileSystemConfigurationSchema)),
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
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.CreateFileSystem'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateFileSystemRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
