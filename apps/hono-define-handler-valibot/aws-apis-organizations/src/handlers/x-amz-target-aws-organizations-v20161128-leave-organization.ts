import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128LeaveOrganizationHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128LeaveOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization',
  postXAmzTargetAWSOrganizationsV20161128LeaveOrganizationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
