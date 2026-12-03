import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101UpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication',
  postXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
