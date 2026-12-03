import { Hono } from 'hono'
import { postXAmzTargetSageMakerListAssociationsHandler } from '../routes'

export const xAmzTargetSageMakerListAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAssociations',
  postXAmzTargetSageMakerListAssociationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
