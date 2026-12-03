import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101ListServerNeighborsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
  postXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
