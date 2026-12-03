import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'text/xml': { schema: resolver(ExportTaskSchema) } },
        },
        '480': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotNotFoundFaultSchema) } },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'ExportTaskAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ExportTaskAlreadyExistsFaultSchema) } },
        },
        '484': {
          description: 'InvalidS3BucketFault',
          content: { 'text/xml': { schema: resolver(InvalidS3BucketFaultSchema) } },
        },
        '485': {
          description: 'IamRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(IamRoleNotFoundFaultSchema) } },
        },
        '486': {
          description: 'IamRoleMissingPermissionsFault',
          content: { 'text/xml': { schema: resolver(IamRoleMissingPermissionsFaultSchema) } },
        },
        '487': {
          description: 'InvalidExportOnlyFault',
          content: { 'text/xml': { schema: resolver(InvalidExportOnlyFaultSchema) } },
        },
        '488': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '489': {
          description: 'InvalidExportSourceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidExportSourceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ExportTaskIdentifier: z.string(),
        SourceArn: z.string(),
        S3BucketName: z.string(),
        IamRoleArn: z.string(),
        KmsKeyId: z.string(),
        S3Prefix: z.string().exactOptional(),
        ExportOnly: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('StartExportTask'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'text/xml': { schema: resolver(ExportTaskSchema) } },
        },
        '480': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotNotFoundFaultSchema) } },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'ExportTaskAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ExportTaskAlreadyExistsFaultSchema) } },
        },
        '484': {
          description: 'InvalidS3BucketFault',
          content: { 'text/xml': { schema: resolver(InvalidS3BucketFaultSchema) } },
        },
        '485': {
          description: 'IamRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(IamRoleNotFoundFaultSchema) } },
        },
        '486': {
          description: 'IamRoleMissingPermissionsFault',
          content: { 'text/xml': { schema: resolver(IamRoleMissingPermissionsFaultSchema) } },
        },
        '487': {
          description: 'InvalidExportOnlyFault',
          content: { 'text/xml': { schema: resolver(InvalidExportOnlyFaultSchema) } },
        },
        '488': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '489': {
          description: 'InvalidExportSourceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidExportSourceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('StartExportTask'), Version: z.literal('2014-10-31') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
