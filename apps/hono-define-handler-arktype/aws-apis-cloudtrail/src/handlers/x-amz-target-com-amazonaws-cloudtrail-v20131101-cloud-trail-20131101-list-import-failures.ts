import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailuresHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailuresHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailuresHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
