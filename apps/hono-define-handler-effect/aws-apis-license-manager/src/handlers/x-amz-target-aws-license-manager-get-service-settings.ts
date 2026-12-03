import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerGetServiceSettingsHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerGetServiceSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetServiceSettings',
  postXAmzTargetAWSLicenseManagerGetServiceSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
