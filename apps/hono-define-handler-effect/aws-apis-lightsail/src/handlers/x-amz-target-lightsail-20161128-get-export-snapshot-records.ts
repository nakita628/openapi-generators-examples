import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetExportSnapshotRecordsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetExportSnapshotRecordsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords',
  postXAmzTargetLightsail20161128GetExportSnapshotRecordsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
