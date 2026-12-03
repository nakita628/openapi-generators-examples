import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  DBClusterSnapshotAlreadyExistsFaultSchema,
  InvalidDBClusterSnapshotStateFaultSchema,
  SnapshotQuotaExceededFaultSchema,
  DeleteDBClusterResultSchema,
} from '../components'

export const actionDeleteDbClusterHandler = new Hono()
  .get(
    '/#Action=DeleteDBCluster',
    describeRoute({
      operationId: 'GET_DeleteDBCluster',
      description:
        "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBClusterResultSchema) } },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '482': {
          description: 'DBClusterSnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterSnapshotStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        DBClusterIdentifier: 'string',
        'SkipFinalSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'FinalDBSnapshotIdentifier?': 'string',
        Action: "'DeleteDBCluster'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteDBCluster',
    describeRoute({
      operationId: 'POST_DeleteDBCluster',
      description:
        "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBClusterResultSchema) } },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '482': {
          description: 'DBClusterSnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterSnapshotStateFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteDBCluster'", Version: "'2014-10-31'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
