import { Hono } from 'hono'
import {
  getActionApplySecurityGroupsToClientVpnTargetNetworkHandler,
  postActionApplySecurityGroupsToClientVpnTargetNetworkHandler,
} from '../routes'

export const actionApplySecurityGroupsToClientVpnTargetNetworkHandler = new Hono()
  .get(
    '/#Action=ApplySecurityGroupsToClientVpnTargetNetwork',
    getActionApplySecurityGroupsToClientVpnTargetNetworkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ApplySecurityGroupsToClientVpnTargetNetwork',
    postActionApplySecurityGroupsToClientVpnTargetNetworkHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
