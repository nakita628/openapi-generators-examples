import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerExtendLicenseConsumptionHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerExtendLicenseConsumptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption',
  postXAmzTargetAWSLicenseManagerExtendLicenseConsumptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
