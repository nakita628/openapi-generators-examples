import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314ListServicesHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314ListServicesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
  postXAmzTargetRoute53AutoNamingV20170314ListServicesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
