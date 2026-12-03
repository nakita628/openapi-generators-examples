import { Hono } from 'hono'
import { postXAmzTargetTrentServiceSignHandler } from '../routes'

export const xAmzTargetTrentServiceSignHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.Sign',
  postXAmzTargetTrentServiceSignHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
