import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ExportTaskSchema)) },
          },
        },
        '480': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ExportTaskAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ExportTaskAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidS3BucketFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidS3BucketFaultSchema)) },
          },
        },
        '485': {
          description: 'IamRoleNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(IamRoleNotFoundFaultSchema)) },
          },
        },
        '486': {
          description: 'IamRoleMissingPermissionsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(IamRoleMissingPermissionsFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidExportOnlyFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidExportOnlyFaultSchema)),
            },
          },
        },
        '488': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidExportSourceStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidExportSourceStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExportTaskIdentifier: Schema.String,
          SourceArn: Schema.String,
          S3BucketName: Schema.String,
          IamRoleArn: Schema.String,
          KmsKeyId: Schema.String,
          S3Prefix: Schema.optionalKey(Schema.String),
          ExportOnly: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StringSchema)),
            ),
          ),
          Action: Schema.Literal('StartExportTask'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    ),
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
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ExportTaskSchema)) },
          },
        },
        '480': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ExportTaskAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ExportTaskAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidS3BucketFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidS3BucketFaultSchema)) },
          },
        },
        '485': {
          description: 'IamRoleNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(IamRoleNotFoundFaultSchema)) },
          },
        },
        '486': {
          description: 'IamRoleMissingPermissionsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(IamRoleMissingPermissionsFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidExportOnlyFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidExportOnlyFaultSchema)),
            },
          },
        },
        '488': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidExportSourceStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidExportSourceStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StartExportTask'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
