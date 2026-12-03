import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCreateOrganizationHandler } from '../routes'

export const xAmzTargetWorkMailServiceCreateOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateOrganization',
  postXAmzTargetWorkMailServiceCreateOrganizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
