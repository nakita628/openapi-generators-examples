import { Hono } from 'hono'
import { postXAmzTargetHealthLakeStartFHIRImportJobHandler } from '../routes'

export const xAmzTargetHealthLakeStartFhirImportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.StartFHIRImportJob',
  postXAmzTargetHealthLakeStartFHIRImportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
