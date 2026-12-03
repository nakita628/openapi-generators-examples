import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceDescribeBackupsHandler } from '../routes'

export const xAmzTargetBaldrApiServiceDescribeBackupsHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DescribeBackups',
  postXAmzTargetBaldrApiServiceDescribeBackupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
