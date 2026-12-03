import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeclientvpntargetnetworksModel } from './model'

export const actionDescribeclientvpntargetnetworks = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeClientVpnTargetNetworks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclientvpntargetnetworksModel.GET_DescribeClientVpnTargetNetworksQuery,
    headers: ActionDescribeclientvpntargetnetworksModel.GET_DescribeClientVpnTargetNetworksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the target networks associated with the specified Client VPN endpoint.',
      operationId: 'GET_DescribeClientVpnTargetNetworks',
    },
  })
  .post('/#Action=DescribeClientVpnTargetNetworks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclientvpntargetnetworksModel.POST_DescribeClientVpnTargetNetworksQuery,
    headers: ActionDescribeclientvpntargetnetworksModel.POST_DescribeClientVpnTargetNetworksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the target networks associated with the specified Client VPN endpoint.',
      operationId: 'POST_DescribeClientVpnTargetNetworks',
    },
  })
