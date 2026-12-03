import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('KinesisAnalytics_20180523.ListApplicationSnapshots'),
    }),
  ),
  validator('json', ListApplicationSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
