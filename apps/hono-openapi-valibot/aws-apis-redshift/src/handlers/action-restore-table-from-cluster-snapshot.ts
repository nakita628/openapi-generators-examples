import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  ClusterSnapshotNotFoundFaultSchema,
  InvalidClusterSnapshotStateFaultSchema,
  RestoreTableFromClusterSnapshotResultSchema,
  InProgressTableRestoreQuotaExceededFaultSchema,
  InvalidTableRestoreArgumentFaultSchema,
} from '../components'

export const actionRestoreTableFromClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreTableFromClusterSnapshot',
    describeRoute({
      operationId: 'GET_RestoreTableFromClusterSnapshot',
      description:
        '<p>Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from.</p> <p>You cannot use <code>RestoreTableFromClusterSnapshot</code> to restore a table with the same name as an existing table in an Amazon Redshift cluster. That is, you cannot overwrite an existing table in a cluster with a restored table. If you want to replace your original table with a new, restored table, then rename or drop your original table before you call <code>RestoreTableFromClusterSnapshot</code>. When you have renamed your original table, then you can pass the original name of the table as the <code>NewTableName</code> parameter value in the call to <code>RestoreTableFromClusterSnapshot</code>. This way, you can replace the original table with the table created from the snapshot.</p> <p>You can\'t use this operation to restore tables with <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html#t_Sorting_data-interleaved">interleaved sort keys</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RestoreTableFromClusterSnapshotResultSchema) },
          },
        },
        '480': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InProgressTableRestoreQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(InProgressTableRestoreQuotaExceededFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidTableRestoreArgumentFault',
          content: { 'text/xml': { schema: resolver(InvalidTableRestoreArgumentFaultSchema) } },
        },
        '484': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceDatabaseName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceSchemaName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SourceTableName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        TargetDatabaseName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        TargetSchemaName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NewTableName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        EnableCaseSensitiveIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('RestoreTableFromClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RestoreTableFromClusterSnapshot',
    describeRoute({
      operationId: 'POST_RestoreTableFromClusterSnapshot',
      description:
        '<p>Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from.</p> <p>You cannot use <code>RestoreTableFromClusterSnapshot</code> to restore a table with the same name as an existing table in an Amazon Redshift cluster. That is, you cannot overwrite an existing table in a cluster with a restored table. If you want to replace your original table with a new, restored table, then rename or drop your original table before you call <code>RestoreTableFromClusterSnapshot</code>. When you have renamed your original table, then you can pass the original name of the table as the <code>NewTableName</code> parameter value in the call to <code>RestoreTableFromClusterSnapshot</code>. This way, you can replace the original table with the table created from the snapshot.</p> <p>You can\'t use this operation to restore tables with <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html#t_Sorting_data-interleaved">interleaved sort keys</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RestoreTableFromClusterSnapshotResultSchema) },
          },
        },
        '480': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InProgressTableRestoreQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(InProgressTableRestoreQuotaExceededFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidTableRestoreArgumentFault',
          content: { 'text/xml': { schema: resolver(InvalidTableRestoreArgumentFaultSchema) } },
        },
        '484': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('RestoreTableFromClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
