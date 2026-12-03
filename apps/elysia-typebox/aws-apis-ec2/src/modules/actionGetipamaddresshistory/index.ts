import { Elysia, t } from 'elysia'
import { ActionGetipamaddresshistoryModel } from './model'

export const actionGetipamaddresshistory = new Elysia()
  .get('/#Action=GetIpamAddressHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipamaddresshistoryModel.GET_GetIpamAddressHistoryQuery,
    headers: ActionGetipamaddresshistoryModel.GET_GetIpamAddressHistoryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieve historical information about a CIDR within an IPAM scope. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/view-history-cidr-ipam.html">View the history of IP addresses</a> in the <i>Amazon VPC IPAM User Guide</i>.',
      operationId: 'GET_GetIpamAddressHistory',
    },
  })
  .post('/#Action=GetIpamAddressHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipamaddresshistoryModel.POST_GetIpamAddressHistoryQuery,
    headers: ActionGetipamaddresshistoryModel.POST_GetIpamAddressHistoryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieve historical information about a CIDR within an IPAM scope. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/view-history-cidr-ipam.html">View the history of IP addresses</a> in the <i>Amazon VPC IPAM User Guide</i>.',
      operationId: 'POST_GetIpamAddressHistory',
    },
  })
