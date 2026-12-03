import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128RebootInstanceHandler } from '../routes'

export const xAmzTargetLightsail20161128RebootInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.RebootInstance',
  postXAmzTargetLightsail20161128RebootInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
