import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
  postXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
