import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeregisterMailDomainHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeregisterMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeregisterMailDomain',
  postXAmzTargetWorkMailServiceDeregisterMailDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
