import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCreateGrantVersionHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCreateGrantVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CreateGrantVersion',
  postXAmzTargetAWSLicenseManagerCreateGrantVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
