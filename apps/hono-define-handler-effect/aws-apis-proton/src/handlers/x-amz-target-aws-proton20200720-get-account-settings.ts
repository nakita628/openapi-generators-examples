import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetAccountSettingsHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetAccountSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetAccountSettings',
  postXAmzTargetAwsProton20200720GetAccountSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
