import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeBatchCreateVariableHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeBatchCreateVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.BatchCreateVariable',
  postXAmzTargetAWSHawksNestServiceFacadeBatchCreateVariableHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
