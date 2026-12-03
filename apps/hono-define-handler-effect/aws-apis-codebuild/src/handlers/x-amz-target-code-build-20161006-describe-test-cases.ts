import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DescribeTestCasesHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DescribeTestCasesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DescribeTestCases',
  postXAmzTargetCodeBuild20161006DescribeTestCasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
