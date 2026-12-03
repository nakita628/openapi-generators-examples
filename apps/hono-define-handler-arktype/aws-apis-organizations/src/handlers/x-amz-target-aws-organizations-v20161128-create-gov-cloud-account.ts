import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128CreateGovCloudAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount',
  postXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
