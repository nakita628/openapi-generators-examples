import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListReceivedLicensesHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListReceivedLicensesHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses',
  postXAmzTargetAWSLicenseManagerListReceivedLicensesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
