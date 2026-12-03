import { Hono } from 'hono'
import { postXAmzTargetHealthLakeListFHIRImportJobsHandler } from '../routes'

export const xAmzTargetHealthLakeListFhirImportJobsHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.ListFHIRImportJobs',
  postXAmzTargetHealthLakeListFHIRImportJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
