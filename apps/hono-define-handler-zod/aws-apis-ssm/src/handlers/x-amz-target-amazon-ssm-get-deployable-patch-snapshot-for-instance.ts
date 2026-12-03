import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceHandler } from '../routes'

export const xAmzTargetAmazonSsmGetDeployablePatchSnapshotForInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance',
  postXAmzTargetAmazonSSMGetDeployablePatchSnapshotForInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
