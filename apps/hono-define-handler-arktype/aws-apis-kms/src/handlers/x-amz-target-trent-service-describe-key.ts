import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDescribeKeyHandler } from '../routes'

export const xAmzTargetTrentServiceDescribeKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DescribeKey',
  postXAmzTargetTrentServiceDescribeKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
