import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDescribeLabelGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
