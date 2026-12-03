import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCreateLicenseVersionHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCreateLicenseVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion',
  postXAmzTargetAWSLicenseManagerCreateLicenseVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
