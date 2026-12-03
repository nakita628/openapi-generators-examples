import { Hono } from 'hono'
import { postXAmzTargetTrentServiceUpdatePrimaryRegionHandler } from '../routes'

export const xAmzTargetTrentServiceUpdatePrimaryRegionHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.UpdatePrimaryRegion',
  postXAmzTargetTrentServiceUpdatePrimaryRegionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
