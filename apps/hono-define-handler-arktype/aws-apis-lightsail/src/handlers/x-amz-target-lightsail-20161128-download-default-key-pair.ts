import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DownloadDefaultKeyPairHandler } from '../routes'

export const xAmzTargetLightsail20161128DownloadDefaultKeyPairHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair',
  postXAmzTargetLightsail20161128DownloadDefaultKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
