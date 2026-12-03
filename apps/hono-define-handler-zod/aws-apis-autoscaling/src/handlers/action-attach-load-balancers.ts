import { Hono } from 'hono'
import {
  getActionAttachLoadBalancersHandler,
  postActionAttachLoadBalancersHandler,
} from '../routes'

export const actionAttachLoadBalancersHandler = new Hono()
  .get(
    '/#Action=AttachLoadBalancers',
    getActionAttachLoadBalancersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachLoadBalancers',
    postActionAttachLoadBalancersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
