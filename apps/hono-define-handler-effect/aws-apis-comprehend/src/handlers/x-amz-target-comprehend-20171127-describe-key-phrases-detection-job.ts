import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeKeyPhrasesDetectionJob',
  postXAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
