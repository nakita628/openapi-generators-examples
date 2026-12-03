import { Hono } from 'hono'
import { postXAmzTargetHealthLakeDescribeFHIRDatastoreHandler } from '../routes'

export const xAmzTargetHealthLakeDescribeFhirDatastoreHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DescribeFHIRDatastore',
  postXAmzTargetHealthLakeDescribeFHIRDatastoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
