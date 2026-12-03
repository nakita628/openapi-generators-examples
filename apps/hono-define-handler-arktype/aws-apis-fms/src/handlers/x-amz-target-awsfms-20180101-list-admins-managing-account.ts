import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListAdminsManagingAccountHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListAdminsManagingAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount',
  postXAmzTargetAWSFMS20180101ListAdminsManagingAccountHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
