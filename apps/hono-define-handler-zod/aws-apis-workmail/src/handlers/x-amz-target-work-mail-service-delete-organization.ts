import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteOrganizationHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteOrganization',
  postXAmzTargetWorkMailServiceDeleteOrganizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
