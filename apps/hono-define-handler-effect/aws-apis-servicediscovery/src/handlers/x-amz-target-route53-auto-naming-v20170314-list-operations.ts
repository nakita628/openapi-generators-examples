import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314ListOperationsHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314ListOperationsHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
  postXAmzTargetRoute53AutoNamingV20170314ListOperationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
