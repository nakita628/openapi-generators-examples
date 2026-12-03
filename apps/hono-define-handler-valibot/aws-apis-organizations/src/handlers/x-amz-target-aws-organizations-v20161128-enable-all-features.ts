import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128EnableAllFeaturesHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures',
  postXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
