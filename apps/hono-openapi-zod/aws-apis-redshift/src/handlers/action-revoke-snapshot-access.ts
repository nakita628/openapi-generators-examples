import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedOperationFaultSchema,
  ClusterSnapshotNotFoundFaultSchema,
  AccessToSnapshotDeniedFaultSchema,
  AuthorizationNotFoundFaultSchema,
  RevokeSnapshotAccessResultSchema,
} from '../components'

export const actionRevokeSnapshotAccessHandler = new Hono()
  .get(
    '/#Action=RevokeSnapshotAccess',
    describeRoute({
      operationId: 'GET_RevokeSnapshotAccess',
      description:
        '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RevokeSnapshotAccessResultSchema) } },
        },
        '480': {
          description: 'AccessToSnapshotDeniedFault',
          content: { 'text/xml': { schema: resolver(AccessToSnapshotDeniedFaultSchema) } },
        },
        '481': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '482': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '483': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        AccountWithRestoreAccess: z.string().max(2147483647),
        Action: z.literal('RevokeSnapshotAccess'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=RevokeSnapshotAccess',
    describeRoute({
      operationId: 'POST_RevokeSnapshotAccess',
      description:
        '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RevokeSnapshotAccessResultSchema) } },
        },
        '480': {
          description: 'AccessToSnapshotDeniedFault',
          content: { 'text/xml': { schema: resolver(AccessToSnapshotDeniedFaultSchema) } },
        },
        '481': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '482': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '483': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RevokeSnapshotAccess'), Version: z.literal('2012-12-01') }),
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
