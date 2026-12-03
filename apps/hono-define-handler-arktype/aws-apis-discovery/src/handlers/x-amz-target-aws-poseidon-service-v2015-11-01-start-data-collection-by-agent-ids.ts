import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101StartDataCollectionByAgentIdsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    postXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
