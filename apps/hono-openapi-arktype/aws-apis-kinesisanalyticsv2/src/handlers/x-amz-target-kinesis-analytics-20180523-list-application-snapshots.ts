import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArgumentExceptionSchema,
  UnsupportedOperationExceptionSchema,
  ListApplicationSnapshotsResponseSchema,
  ListApplicationSnapshotsRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots',
  describeRoute({
    operationId: 'ListApplicationSnapshots',
    description: 'Lists information about the current application snapshots.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListApplicationSnapshotsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'KinesisAnalytics_20180523.ListApplicationSnapshots'",
    }),
  ),
  validator('json', ListApplicationSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
