import { Hono } from 'hono'
import {
  getActionDisassociateClientVpnTargetNetworkHandler,
  postActionDisassociateClientVpnTargetNetworkHandler,
} from '../routes'

export const actionDisassociateClientVpnTargetNetworkHandler = new Hono()
  .get(
    '/#Action=DisassociateClientVpnTargetNetwork',
    getActionDisassociateClientVpnTargetNetworkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateClientVpnTargetNetwork',
    postActionDisassociateClientVpnTargetNetworkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
