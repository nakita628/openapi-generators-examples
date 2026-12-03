import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteExternalModelHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteExternalModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteExternalModel',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteExternalModelHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
