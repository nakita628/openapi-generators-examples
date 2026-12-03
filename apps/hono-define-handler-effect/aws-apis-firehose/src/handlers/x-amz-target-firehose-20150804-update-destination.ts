import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804UpdateDestinationHandler } from '../routes'

export const xAmzTargetFirehose20150804UpdateDestinationHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.UpdateDestination',
  postXAmzTargetFirehose20150804UpdateDestinationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
