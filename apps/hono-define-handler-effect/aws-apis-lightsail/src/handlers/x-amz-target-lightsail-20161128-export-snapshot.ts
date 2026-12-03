import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128ExportSnapshotHandler } from '../routes'

export const xAmzTargetLightsail20161128ExportSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.ExportSnapshot',
  postXAmzTargetLightsail20161128ExportSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
