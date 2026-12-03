import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    postXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
