import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeliverConfigSnapshotHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeliverConfigSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot',
  postXAmzTargetStarlingDoveServiceDeliverConfigSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
