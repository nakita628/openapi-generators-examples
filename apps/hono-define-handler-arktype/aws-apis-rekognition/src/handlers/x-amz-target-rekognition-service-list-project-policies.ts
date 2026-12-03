import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceListProjectPoliciesHandler } from '../routes'

export const xAmzTargetRekognitionServiceListProjectPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListProjectPolicies',
  postXAmzTargetRekognitionServiceListProjectPoliciesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
