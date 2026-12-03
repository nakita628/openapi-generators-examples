import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128StopInstanceHandler } from '../routes'

export const xAmzTargetLightsail20161128StopInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.StopInstance',
  postXAmzTargetLightsail20161128StopInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
