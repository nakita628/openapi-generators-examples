import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeLocationFsxWindowsHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeLocationFsxWindowsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
  postXAmzTargetFmrsServiceDescribeLocationFsxWindowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
