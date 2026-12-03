import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadataHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetEventPredictionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPredictionMetadata',
  postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
