import { Hono } from 'hono'
import { postXAmzTargetDataPipelineReportTaskRunnerHeartbeatHandler } from '../routes'

export const xAmzTargetDataPipelineReportTaskRunnerHeartbeatHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat',
  postXAmzTargetDataPipelineReportTaskRunnerHeartbeatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
