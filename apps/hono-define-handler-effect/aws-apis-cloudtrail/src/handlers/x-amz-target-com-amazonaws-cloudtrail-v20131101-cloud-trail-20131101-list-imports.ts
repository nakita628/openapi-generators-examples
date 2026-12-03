import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImports',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
