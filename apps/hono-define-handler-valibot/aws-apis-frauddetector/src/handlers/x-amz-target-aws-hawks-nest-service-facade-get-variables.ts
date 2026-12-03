import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetVariablesHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetVariablesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetVariables',
  postXAmzTargetAWSHawksNestServiceFacadeGetVariablesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
