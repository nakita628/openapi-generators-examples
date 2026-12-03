import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListAdminAccountsForOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
  postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
