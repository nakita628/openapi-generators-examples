import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeStopSolutionVersionCreationHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeStopSolutionVersionCreationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation',
  postXAmzTargetAmazonPersonalizeStopSolutionVersionCreationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
