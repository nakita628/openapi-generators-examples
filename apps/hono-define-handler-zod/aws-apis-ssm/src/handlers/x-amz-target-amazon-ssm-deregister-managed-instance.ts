import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeregisterManagedInstanceHandler } from '../routes'

export const xAmzTargetAmazonSsmDeregisterManagedInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
  postXAmzTargetAmazonSSMDeregisterManagedInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
