import { Hono } from 'hono'
import { postXAmzTargetHealthLakeDescribeFHIRExportJobHandler } from '../routes'

export const xAmzTargetHealthLakeDescribeFhirExportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
  postXAmzTargetHealthLakeDescribeFHIRExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
