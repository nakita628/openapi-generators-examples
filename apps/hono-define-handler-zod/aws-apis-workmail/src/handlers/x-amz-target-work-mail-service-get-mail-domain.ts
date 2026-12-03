import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceGetMailDomainHandler } from '../routes'

export const xAmzTargetWorkMailServiceGetMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetMailDomain',
  postXAmzTargetWorkMailServiceGetMailDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
