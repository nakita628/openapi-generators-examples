import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDescribeCustomKeyStoresHandler } from '../routes'

export const xAmzTargetTrentServiceDescribeCustomKeyStoresHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DescribeCustomKeyStores',
  postXAmzTargetTrentServiceDescribeCustomKeyStoresHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
