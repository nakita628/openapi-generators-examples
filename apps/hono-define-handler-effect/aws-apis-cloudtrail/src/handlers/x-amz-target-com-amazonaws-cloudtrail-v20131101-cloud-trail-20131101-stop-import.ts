import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImportHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImportHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopImport',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImportHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
