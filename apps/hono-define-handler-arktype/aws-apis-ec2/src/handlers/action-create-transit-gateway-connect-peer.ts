import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayConnectPeerHandler,
  postActionCreateTransitGatewayConnectPeerHandler,
} from '../routes'

export const actionCreateTransitGatewayConnectPeerHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayConnectPeer',
    getActionCreateTransitGatewayConnectPeerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayConnectPeer',
    postActionCreateTransitGatewayConnectPeerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
