import { Hono } from 'hono'
import { postXAmzTargetTrentServiceUpdateKeyDescriptionHandler } from '../routes'

export const xAmzTargetTrentServiceUpdateKeyDescriptionHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.UpdateKeyDescription',
  postXAmzTargetTrentServiceUpdateKeyDescriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
