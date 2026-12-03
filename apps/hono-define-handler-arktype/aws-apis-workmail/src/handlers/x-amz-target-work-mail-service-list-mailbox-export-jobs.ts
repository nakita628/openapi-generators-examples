import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListMailboxExportJobsHandler } from '../routes'

export const xAmzTargetWorkMailServiceListMailboxExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMailboxExportJobs',
  postXAmzTargetWorkMailServiceListMailboxExportJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
