import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101StartImportTaskHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101StartImportTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask',
  postXAmzTargetAWSPoseidonServiceV20151101StartImportTaskHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
