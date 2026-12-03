import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeExportTasksHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks',
  postXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
