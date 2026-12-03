import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListResourceInventoryHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListResourceInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
  postXAmzTargetAWSLicenseManagerListResourceInventoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
