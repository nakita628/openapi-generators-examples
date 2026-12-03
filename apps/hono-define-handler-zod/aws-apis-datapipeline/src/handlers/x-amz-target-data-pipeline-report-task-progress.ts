import { Hono } from 'hono'
import { postXAmzTargetDataPipelineReportTaskProgressHandler } from '../routes'

export const xAmzTargetDataPipelineReportTaskProgressHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ReportTaskProgress',
  postXAmzTargetDataPipelineReportTaskProgressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
