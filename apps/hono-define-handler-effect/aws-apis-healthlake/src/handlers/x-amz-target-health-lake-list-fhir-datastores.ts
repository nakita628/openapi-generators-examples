import { Hono } from 'hono'
import { postXAmzTargetHealthLakeListFHIRDatastoresHandler } from '../routes'

export const xAmzTargetHealthLakeListFhirDatastoresHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.ListFHIRDatastores',
  postXAmzTargetHealthLakeListFHIRDatastoresHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
