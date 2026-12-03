import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DeleteApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
  postXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
