import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127StartFlywheelIterationHandler } from '../routes'

export const xAmzTargetComprehend20171127StartFlywheelIterationHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartFlywheelIteration',
  postXAmzTargetComprehend20171127StartFlywheelIterationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
