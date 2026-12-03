import { Hono } from 'hono'
import { postXAmzTargetHealthLakeDeleteFHIRDatastoreHandler } from '../routes'

export const xAmzTargetHealthLakeDeleteFhirDatastoreHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DeleteFHIRDatastore',
  postXAmzTargetHealthLakeDeleteFHIRDatastoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
