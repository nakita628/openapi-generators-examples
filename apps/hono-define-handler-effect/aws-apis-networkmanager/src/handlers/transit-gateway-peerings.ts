import { Hono } from 'hono'
import {
  postTransitGatewayPeeringsHandler,
  getTransitGatewayPeeringsPeeringIdHandler,
} from '../routes'

export const transitGatewayPeeringsHandler = new Hono()
  .post(
    '/transit-gateway-peerings',
    postTransitGatewayPeeringsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transit-gateway-peerings/:peeringId',
    getTransitGatewayPeeringsPeeringIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
