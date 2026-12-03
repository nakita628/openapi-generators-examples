import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImportHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImportHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartImport',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImportHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
