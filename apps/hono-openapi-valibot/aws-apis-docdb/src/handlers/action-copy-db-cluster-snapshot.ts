import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  InvalidDBClusterStateFaultSchema,
  CopyDBClusterSnapshotResultSchema,
  DBClusterSnapshotAlreadyExistsFaultSchema,
  DBClusterSnapshotNotFoundFaultSchema,
  InvalidDBClusterSnapshotStateFaultSchema,
  SnapshotQuotaExceededFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
} from '../components'

export const actionCopyDbClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=CopyDBClusterSnapshot',
    describeRoute({
      operationId: 'GET_CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDBClusterSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBClusterSnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterSnapshotStateFaultSchema) } },
        },
        '484': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '485': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SourceDBClusterSnapshotIdentifier: v.string(),
        TargetDBClusterSnapshotIdentifier: v.string(),
        KmsKeyId: v.optional(v.string()),
        PreSignedUrl: v.optional(v.string()),
        CopyTags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CopyDBClusterSnapshot'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=CopyDBClusterSnapshot',
    describeRoute({
      operationId: 'POST_CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDBClusterSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBClusterSnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterSnapshotStateFaultSchema) } },
        },
        '484': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '485': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CopyDBClusterSnapshot'), Version: v.literal('2014-10-31') }),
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
