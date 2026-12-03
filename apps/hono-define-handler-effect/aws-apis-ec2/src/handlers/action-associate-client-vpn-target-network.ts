import { Hono } from 'hono'
import {
  getActionAssociateClientVpnTargetNetworkHandler,
  postActionAssociateClientVpnTargetNetworkHandler,
} from '../routes'

export const actionAssociateClientVpnTargetNetworkHandler = new Hono()
  .get(
    '/#Action=AssociateClientVpnTargetNetwork',
    getActionAssociateClientVpnTargetNetworkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateClientVpnTargetNetwork',
    postActionAssociateClientVpnTargetNetworkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
