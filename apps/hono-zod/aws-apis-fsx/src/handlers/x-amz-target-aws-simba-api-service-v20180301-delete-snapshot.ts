import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteSnapshotRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteSnapshot',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteSnapshot'),
    }),
  ),
  sValidator('json', DeleteSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
