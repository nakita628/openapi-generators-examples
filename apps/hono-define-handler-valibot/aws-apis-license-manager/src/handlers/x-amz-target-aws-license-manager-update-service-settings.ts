import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerUpdateServiceSettingsHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerUpdateServiceSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings',
  postXAmzTargetAWSLicenseManagerUpdateServiceSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
