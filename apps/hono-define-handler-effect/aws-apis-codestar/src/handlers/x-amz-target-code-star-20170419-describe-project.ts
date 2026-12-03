import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419DescribeProjectHandler } from '../routes'

export const xAmzTargetCodeStar20170419DescribeProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DescribeProject',
  postXAmzTargetCodeStar20170419DescribeProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
