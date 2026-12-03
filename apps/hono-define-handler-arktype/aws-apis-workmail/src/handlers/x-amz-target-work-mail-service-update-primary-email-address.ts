import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressHandler } from '../routes'

export const xAmzTargetWorkMailServiceUpdatePrimaryEmailAddressHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress',
  postXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
