import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateLocationFsxWindowsHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateLocationFsxWindowsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
  postXAmzTargetFmrsServiceCreateLocationFsxWindowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
