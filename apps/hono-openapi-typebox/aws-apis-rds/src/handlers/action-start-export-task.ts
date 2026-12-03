import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBClusterNotFoundFaultSchema,
  DBSnapshotNotFoundFaultSchema,
  ExportTaskSchema,
  DBClusterSnapshotNotFoundFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  StringSchema,
  InvalidS3BucketFaultSchema,
  ExportTaskAlreadyExistsFaultSchema,
  IamRoleNotFoundFaultSchema,
  IamRoleMissingPermissionsFaultSchema,
  InvalidExportOnlyFaultSchema,
  InvalidExportSourceStateFaultSchema,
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

export const actionStartExportTaskHandler = new Hono()
  .get(
    '/#Action=StartExportTask',
    describeRoute({
      operationId: 'GET_StartExportTask',
      description:
        '<p>Starts an export of DB snapshot or DB cluster data to Amazon S3. The provided IAM role must have access to the S3 bucket.</p> <p>You can\'t export snapshot data from RDS Custom DB instances.</p> <p>You can\'t export cluster data from Multi-AZ DB clusters.</p> <p>For more information on exporting DB snapshot data, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ExportSnapshot.html">Exporting DB snapshot data to Amazon S3</a> in the <i>Amazon RDS User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-export-snapshot.html">Exporting DB cluster snapshot data to Amazon S3</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on exporting DB cluster data, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/export-cluster-data.html">Exporting DB cluster data to Amazon S3</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(ExportTaskSchema)) } },
        },
        '480': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
        '483': {
          description: 'ExportTaskAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ExportTaskAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidS3BucketFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidS3BucketFaultSchema)) },
          },
        },
        '485': {
          description: 'IamRoleNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(IamRoleNotFoundFaultSchema)) },
          },
        },
        '486': {
          description: 'IamRoleMissingPermissionsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(IamRoleMissingPermissionsFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidExportOnlyFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidExportOnlyFaultSchema)) },
          },
        },
        '488': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidExportSourceStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidExportSourceStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ExportTaskIdentifier: Type.String(),
          SourceArn: Type.String(),
          S3BucketName: Type.String(),
          IamRoleArn: Type.String(),
          KmsKeyId: Type.String(),
          S3Prefix: Type.Optional(Type.String()),
          ExportOnly: Type.Optional(Type.Array(StringSchema)),
          Action: Type.Literal('StartExportTask'),
          Version: Type.Literal('2014-10-31'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=StartExportTask',
    describeRoute({
      operationId: 'POST_StartExportTask',
      description:
        '<p>Starts an export of DB snapshot or DB cluster data to Amazon S3. The provided IAM role must have access to the S3 bucket.</p> <p>You can\'t export snapshot data from RDS Custom DB instances.</p> <p>You can\'t export cluster data from Multi-AZ DB clusters.</p> <p>For more information on exporting DB snapshot data, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ExportSnapshot.html">Exporting DB snapshot data to Amazon S3</a> in the <i>Amazon RDS User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-export-snapshot.html">Exporting DB cluster snapshot data to Amazon S3</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on exporting DB cluster data, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/export-cluster-data.html">Exporting DB cluster data to Amazon S3</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(ExportTaskSchema)) } },
        },
        '480': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
        '483': {
          description: 'ExportTaskAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ExportTaskAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidS3BucketFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidS3BucketFaultSchema)) },
          },
        },
        '485': {
          description: 'IamRoleNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(IamRoleNotFoundFaultSchema)) },
          },
        },
        '486': {
          description: 'IamRoleMissingPermissionsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(IamRoleMissingPermissionsFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidExportOnlyFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidExportOnlyFaultSchema)) },
          },
        },
        '488': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidExportSourceStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidExportSourceStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('StartExportTask'),
          Version: Type.Literal('2014-10-31'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
