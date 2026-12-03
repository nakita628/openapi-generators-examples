import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeImportTasksHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks',
  postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
