import { Hono } from 'hono'
import { postXAmzTargetHealthLakeCreateFHIRDatastoreHandler } from '../routes'

export const xAmzTargetHealthLakeCreateFhirDatastoreHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.CreateFHIRDatastore',
  postXAmzTargetHealthLakeCreateFHIRDatastoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
