import { Hono } from 'hono'
import { postXAmzTargetHealthLakeDescribeFHIRImportJobHandler } from '../routes'

export const xAmzTargetHealthLakeDescribeFhirImportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DescribeFHIRImportJob',
  postXAmzTargetHealthLakeDescribeFHIRImportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
