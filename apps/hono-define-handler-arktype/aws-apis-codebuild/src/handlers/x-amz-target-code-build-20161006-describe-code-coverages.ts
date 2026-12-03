import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DescribeCodeCoveragesHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DescribeCodeCoveragesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DescribeCodeCoverages',
  postXAmzTargetCodeBuild20161006DescribeCodeCoveragesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
