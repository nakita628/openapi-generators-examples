import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayConnectPeerHandler,
  postActionDeleteTransitGatewayConnectPeerHandler,
} from '../routes'

export const actionDeleteTransitGatewayConnectPeerHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayConnectPeer',
    getActionDeleteTransitGatewayConnectPeerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayConnectPeer',
    postActionDeleteTransitGatewayConnectPeerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
