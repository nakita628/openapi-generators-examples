import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetDetectorsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetDetectorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectors',
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectorsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
