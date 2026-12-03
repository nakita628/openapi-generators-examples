import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
  BackupNotFoundSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  MissingVolumeConfigurationSchema,
  StorageVirtualMachineNotFoundSchema,
  CreateVolumeFromBackupResponseSchema,
  CreateVolumeFromBackupRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateVolumeFromBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateVolumeFromBackup',
  describeRoute({
    operationId: 'CreateVolumeFromBackup',
    description:
      'Creates a new Amazon FSx for NetApp ONTAP volume from an existing Amazon FSx volume backup.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateVolumeFromBackupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'BackupNotFound',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BackupNotFoundSchema)) },
        },
      },
      '481': {
        description: 'BadRequest',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
        },
      },
      '482': {
        description: 'FileSystemNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FileSystemNotFoundSchema)),
          },
        },
      },
      '483': {
        description: 'IncompatibleParameterError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '485': {
        description: 'MissingVolumeConfiguration',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MissingVolumeConfigurationSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLimitExceededSchema)),
          },
        },
      },
      '487': {
        description: 'StorageVirtualMachineNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StorageVirtualMachineNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.CreateVolumeFromBackup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateVolumeFromBackupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
