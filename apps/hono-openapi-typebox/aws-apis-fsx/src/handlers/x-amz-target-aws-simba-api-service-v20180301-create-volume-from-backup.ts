import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            schema: resolver(toStandardSchemaV1(CreateVolumeFromBackupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'BackupNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BackupNotFoundSchema)) },
        },
      },
      '481': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) } },
      },
      '482': {
        description: 'FileSystemNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FileSystemNotFoundSchema)) },
        },
      },
      '483': {
        description: 'IncompatibleParameterError',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IncompatibleParameterErrorSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '485': {
        description: 'MissingVolumeConfiguration',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MissingVolumeConfigurationSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceLimitExceeded',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceLimitExceededSchema)) },
        },
      },
      '487': {
        description: 'StorageVirtualMachineNotFound',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StorageVirtualMachineNotFoundSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Type.Literal('AWSSimbaAPIService_v20180301.CreateVolumeFromBackup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateVolumeFromBackupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
