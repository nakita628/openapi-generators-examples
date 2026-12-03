import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
  postXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
