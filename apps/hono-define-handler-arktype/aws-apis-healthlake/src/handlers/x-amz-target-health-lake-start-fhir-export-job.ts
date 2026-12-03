import { Hono } from 'hono'
import { postXAmzTargetHealthLakeStartFHIRExportJobHandler } from '../routes'

export const xAmzTargetHealthLakeStartFhirExportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.StartFHIRExportJob',
  postXAmzTargetHealthLakeStartFHIRExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
