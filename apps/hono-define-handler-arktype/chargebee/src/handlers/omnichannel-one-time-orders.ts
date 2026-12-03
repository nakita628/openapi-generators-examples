import { Hono } from 'hono'
import {
  getOmnichannelOneTimeOrdersHandler,
  getOmnichannelOneTimeOrdersOmnichannelOneTimeOrderIdHandler,
} from '../routes'

export const omnichannelOneTimeOrdersHandler = new Hono()
  .get(
    '/omnichannel_one_time_orders',
    getOmnichannelOneTimeOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/omnichannel_one_time_orders/:omnichannel-one-time-order-id',
    getOmnichannelOneTimeOrdersOmnichannelOneTimeOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
