import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListLicensesHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListLicensesHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenses',
  postXAmzTargetAWSLicenseManagerListLicensesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
