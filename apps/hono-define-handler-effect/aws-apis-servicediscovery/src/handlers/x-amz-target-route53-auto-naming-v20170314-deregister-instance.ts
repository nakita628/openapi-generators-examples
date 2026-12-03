import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314DeregisterInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
  postXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
