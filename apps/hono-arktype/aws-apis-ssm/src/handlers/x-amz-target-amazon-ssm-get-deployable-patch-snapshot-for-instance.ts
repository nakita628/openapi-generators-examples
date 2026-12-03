import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDeployablePatchSnapshotForInstanceRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetDeployablePatchSnapshotForInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.GetDeployablePatchSnapshotForInstance'",
    }),
  ),
  sValidator('json', GetDeployablePatchSnapshotForInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
