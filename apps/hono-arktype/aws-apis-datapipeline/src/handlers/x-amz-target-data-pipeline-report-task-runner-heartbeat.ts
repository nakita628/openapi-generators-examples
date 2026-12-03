import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReportTaskRunnerHeartbeatInputSchema } from '../components'

export const xAmzTargetDataPipelineReportTaskRunnerHeartbeatHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DataPipeline.ReportTaskRunnerHeartbeat'",
    }),
  ),
  sValidator('json', ReportTaskRunnerHeartbeatInputSchema),
  (c) => { throw new Error('Not implemented') },
)
