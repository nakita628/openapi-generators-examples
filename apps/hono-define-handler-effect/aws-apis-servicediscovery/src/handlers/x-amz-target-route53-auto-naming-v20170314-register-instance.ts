import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314RegisterInstanceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314RegisterInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance',
  postXAmzTargetRoute53AutoNamingV20170314RegisterInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
