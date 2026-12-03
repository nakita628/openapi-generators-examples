import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListFlywheelIterationHistoryHandler } from '../routes'

export const xAmzTargetComprehend20171127ListFlywheelIterationHistoryHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListFlywheelIterationHistory',
  postXAmzTargetComprehend20171127ListFlywheelIterationHistoryHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
