import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListOrganizationsHandler } from '../routes'

export const xAmzTargetWorkMailServiceListOrganizationsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListOrganizations',
  postXAmzTargetWorkMailServiceListOrganizationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
