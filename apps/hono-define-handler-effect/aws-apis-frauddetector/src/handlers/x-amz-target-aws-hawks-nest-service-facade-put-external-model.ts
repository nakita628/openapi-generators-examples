import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadePutExternalModelHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadePutExternalModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutExternalModel',
  postXAmzTargetAWSHawksNestServiceFacadePutExternalModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
