import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        Identifiers: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(DeleteClusterSnapshotMessageSchema).and('unknown')).array(),
        ),
        Action: "'BatchDeleteClusterSnapshots'",
        Version: "'2012-12-01'",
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
    validator('query', type({ Action: "'BatchDeleteClusterSnapshots'", Version: "'2012-12-01'" })),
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
