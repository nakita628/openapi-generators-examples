import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101CreateApplicationHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101CreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication',
  postXAmzTargetAWSPoseidonServiceV20151101CreateApplicationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
