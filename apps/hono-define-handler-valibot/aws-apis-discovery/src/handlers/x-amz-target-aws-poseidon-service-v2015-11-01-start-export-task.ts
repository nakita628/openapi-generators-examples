import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101StartExportTaskHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101StartExportTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
  postXAmzTargetAWSPoseidonServiceV20151101StartExportTaskHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
