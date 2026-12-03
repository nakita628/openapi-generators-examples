import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListRegistriesHandler } from '../routes'

export const xAmzTargetAwsGlueListRegistriesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListRegistries',
  postXAmzTargetAWSGlueListRegistriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
