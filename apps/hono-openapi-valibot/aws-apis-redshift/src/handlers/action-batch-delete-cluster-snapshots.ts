import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BatchDeleteClusterSnapshotsResultSchema,
  DeleteClusterSnapshotMessageSchema,
  BatchDeleteRequestSizeExceededFaultSchema,
} from '../components'

export const actionBatchDeleteClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=BatchDeleteClusterSnapshots',
    describeRoute({
      operationId: 'GET_BatchDeleteClusterSnapshots',
      description: 'Deletes a set of cluster snapshots.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(BatchDeleteClusterSnapshotsResultSchema) } },
        },
        '480': {
          description: 'BatchDeleteRequestSizeExceededFault',
          content: { 'text/xml': { schema: resolver(BatchDeleteRequestSizeExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Identifiers: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([DeleteClusterSnapshotMessageSchema, v.any()])),
        ),
        Action: v.literal('BatchDeleteClusterSnapshots'),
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
    '/#Action=BatchDeleteClusterSnapshots',
    describeRoute({
      operationId: 'POST_BatchDeleteClusterSnapshots',
      description: 'Deletes a set of cluster snapshots.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(BatchDeleteClusterSnapshotsResultSchema) } },
        },
        '480': {
          description: 'BatchDeleteRequestSizeExceededFault',
          content: { 'text/xml': { schema: resolver(BatchDeleteRequestSizeExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('BatchDeleteClusterSnapshots'),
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
