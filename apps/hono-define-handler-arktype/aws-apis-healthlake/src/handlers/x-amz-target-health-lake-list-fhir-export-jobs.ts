import { Hono } from 'hono'
import { postXAmzTargetHealthLakeListFHIRExportJobsHandler } from '../routes'

export const xAmzTargetHealthLakeListFhirExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.ListFHIRExportJobs',
  postXAmzTargetHealthLakeListFHIRExportJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
