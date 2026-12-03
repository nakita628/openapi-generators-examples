import { Hono } from 'hono'
import { postGetSignalingChannelEndpointHandler } from '../routes'

export const getSignalingChannelEndpointHandler = new Hono().post(
  '/getSignalingChannelEndpoint',
  postGetSignalingChannelEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
