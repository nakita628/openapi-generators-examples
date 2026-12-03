import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(CreateVolumeFromBackupResponseSchema) } },
      },
      '480': {
        description: 'BackupNotFound',
        content: { 'application/json': { schema: resolver(BackupNotFoundSchema) } },
      },
      '481': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '482': {
        description: 'FileSystemNotFound',
        content: { 'application/json': { schema: resolver(FileSystemNotFoundSchema) } },
      },
      '483': {
        description: 'IncompatibleParameterError',
        content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
      },
      '484': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '485': {
        description: 'MissingVolumeConfiguration',
        content: { 'application/json': { schema: resolver(MissingVolumeConfigurationSchema) } },
      },
      '486': {
        description: 'ServiceLimitExceeded',
        content: { 'application/json': { schema: resolver(ServiceLimitExceededSchema) } },
      },
      '487': {
        description: 'StorageVirtualMachineNotFound',
        content: { 'application/json': { schema: resolver(StorageVirtualMachineNotFoundSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.CreateVolumeFromBackup'),
    }),
  ),
  validator('json', CreateVolumeFromBackupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
