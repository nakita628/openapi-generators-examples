import { Hono } from 'hono'
import { postXAmzTargetAWSStepFunctionsListActivitiesHandler } from '../routes'

export const xAmzTargetAwsStepFunctionsListActivitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListActivities',
  postXAmzTargetAWSStepFunctionsListActivitiesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
