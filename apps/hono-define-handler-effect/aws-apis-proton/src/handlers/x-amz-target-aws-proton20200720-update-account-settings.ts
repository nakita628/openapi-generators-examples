import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateAccountSettingsHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateAccountSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateAccountSettings',
  postXAmzTargetAwsProton20200720UpdateAccountSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
