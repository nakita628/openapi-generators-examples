import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeDatasetHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeDatasetHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeDataset',
  postXAmzTargetComprehend20171127DescribeDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
