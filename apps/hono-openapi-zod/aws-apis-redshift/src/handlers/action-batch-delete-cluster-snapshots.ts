import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        Identifiers: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(DeleteClusterSnapshotMessageSchema, z.any())),
        ),
        Action: z.literal('BatchDeleteClusterSnapshots'),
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
      z.object({
        Action: z.literal('BatchDeleteClusterSnapshots'),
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
