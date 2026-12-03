import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  UnsupportedOperationSchema,
  CopyBackupResponseSchema,
  CopyBackupRequestSchema,
  BackupNotFoundSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  InvalidSourceKmsKeySchema,
  InvalidDestinationKmsKeySchema,
  InvalidRegionSchema,
  SourceBackupUnavailableSchema,
  IncompatibleRegionForMultiAZSchema,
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

export const xAmzTargetAwsSimbaApiServiceV20180301CopyBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CopyBackup',
  describeRoute({
    operationId: 'CopyBackup',
    description:
      '<p>Copies an existing backup within the same Amazon Web Services account to another Amazon Web Services Region (cross-Region copy) or within the same Amazon Web Services Region (in-Region copy). You can have up to five backup copy requests in progress to a single destination Region per account.</p> <p>You can use cross-Region backup copies for cross-Region disaster recovery. You can periodically take backups and copy them to another Region so that in the event of a disaster in the primary Region, you can restore from backup and recover availability quickly in the other Region. You can make cross-Region copies only within your Amazon Web Services partition. A partition is a grouping of Regions. Amazon Web Services currently has three partitions: <code>aws</code> (Standard Regions), <code>aws-cn</code> (China Regions), and <code>aws-us-gov</code> (Amazon Web Services GovCloud [US] Regions).</p> <p>You can also use backup copies to clone your file dataset to another Region or within the same Region.</p> <p>You can use the <code>SourceRegion</code> parameter to specify the Amazon Web Services Region from which the backup will be copied. For example, if you make the call from the <code>us-west-1</code> Region and want to copy a backup from the <code>us-east-2</code> Region, you specify <code>us-east-2</code> in the <code>SourceRegion</code> parameter to make a cross-Region copy. If you don\'t specify a Region, the backup copy is created in the same Region where the request is sent from (in-Region copy).</p> <p>For more information about creating backup copies, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/using-backups.html#copy-backups"> Copying backups</a> in the <i>Amazon FSx for Windows User Guide</i>, <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-backups-fsx.html#copy-backups">Copying backups</a> in the <i>Amazon FSx for Lustre User Guide</i>, and <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/using-backups.html#copy-backups">Copying backups</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CopyBackupResponseSchema)) },
        },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) } },
      },
      '481': {
        description: 'BackupNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BackupNotFoundSchema)) },
        },
      },
      '482': {
        description: 'ServiceLimitExceeded',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceLimitExceededSchema)) },
        },
      },
      '483': {
        description: 'UnsupportedOperation',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UnsupportedOperationSchema)) },
        },
      },
      '484': {
        description: 'IncompatibleParameterError',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IncompatibleParameterErrorSchema)),
          },
        },
      },
      '485': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '486': {
        description: 'InvalidSourceKmsKey',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidSourceKmsKeySchema)) },
        },
      },
      '487': {
        description: 'InvalidDestinationKmsKey',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDestinationKmsKeySchema)),
          },
        },
      },
      '488': {
        description: 'InvalidRegion',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidRegionSchema)) },
        },
      },
      '489': {
        description: 'SourceBackupUnavailable',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SourceBackupUnavailableSchema)),
          },
        },
      },
      '490': {
        description: 'IncompatibleRegionForMultiAZ',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IncompatibleRegionForMultiAZSchema)),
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
        'x-amz-target': Type.Literal('AWSSimbaAPIService_v20180301.CopyBackup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CopyBackupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
