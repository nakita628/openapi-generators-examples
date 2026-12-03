import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314DiscoverInstancesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
  postXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
