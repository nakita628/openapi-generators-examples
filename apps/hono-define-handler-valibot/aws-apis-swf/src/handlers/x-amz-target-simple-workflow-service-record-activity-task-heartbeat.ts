import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RecordActivityTaskHeartbeat',
  postXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
