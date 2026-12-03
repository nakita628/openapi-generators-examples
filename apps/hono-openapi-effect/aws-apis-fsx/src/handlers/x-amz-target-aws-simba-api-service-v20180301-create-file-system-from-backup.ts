import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  BackupNotFoundSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  InvalidNetworkSettingsSchema,
  InvalidPerUnitStorageThroughputSchema,
  ActiveDirectoryErrorSchema,
  MissingFileSystemConfigurationSchema,
  CreateFileSystemFromBackupResponseSchema,
  CreateFileSystemFromBackupRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateFileSystemFromBackupHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateFileSystemFromBackup',
    describeRoute({
      operationId: 'CreateFileSystemFromBackup',
      description:
        "<p>Creates a new Amazon FSx for Lustre, Amazon FSx for Windows File Server, or Amazon FSx for OpenZFS file system from an existing Amazon FSx backup.</p> <p>If a file system with the specified client request token exists and the parameters match, this operation returns the description of the file system. If a file system with the specified client request token exists but the parameters don't match, this call returns <code>IncompatibleParameterError</code>. If a file system with the specified client request token doesn't exist, this operation does the following:</p> <ul> <li> <p>Creates a new Amazon FSx file system from backup with an assigned ID, and an initial lifecycle state of <code>CREATING</code>.</p> </li> <li> <p>Returns the description of the file system.</p> </li> </ul> <p>Parameters like the Active Directory, default share name, automatic backup, and backup settings default to the parameters of the file system that was backed up, unless overridden. You can explicitly supply other settings.</p> <p>By using the idempotent operation, you can retry a <code>CreateFileSystemFromBackup</code> call without the risk of creating an extra file system. This approach can be useful when an initial call fails in a way that makes it unclear whether a file system was created. Examples are if a transport level timeout occurred, or your connection was reset. If you use the same client request token and the initial call created a file system, the client receives a success message as long as the parameters are the same.</p> <note> <p>The <code>CreateFileSystemFromBackup</code> call returns while the file system's lifecycle state is still <code>CREATING</code>. You can check the file-system creation status by calling the <a href=\"https://docs.aws.amazon.com/fsx/latest/APIReference/API_DescribeFileSystems.html\"> DescribeFileSystems</a> operation, which returns the file system state along with other information.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateFileSystemFromBackupResponseSchema)),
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
          description: 'InvalidNetworkSettings',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNetworkSettingsSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidPerUnitStorageThroughput',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidPerUnitStorageThroughputSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLimitExceededSchema)),
            },
          },
        },
        '486': {
          description: 'BackupNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BackupNotFoundSchema)),
            },
          },
        },
        '487': {
          description: 'InternalServerError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
        '488': {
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
          'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.CreateFileSystemFromBackup'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateFileSystemFromBackupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
