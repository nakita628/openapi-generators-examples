import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101StopDataCollectionByAgentIdsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
    postXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
