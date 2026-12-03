import { Hono } from 'hono'
import {
  getActionDescribeClientVpnTargetNetworksHandler,
  postActionDescribeClientVpnTargetNetworksHandler,
} from '../routes'

export const actionDescribeClientVpnTargetNetworksHandler = new Hono()
  .get(
    '/#Action=DescribeClientVpnTargetNetworks',
    getActionDescribeClientVpnTargetNetworksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClientVpnTargetNetworks',
    postActionDescribeClientVpnTargetNetworksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
