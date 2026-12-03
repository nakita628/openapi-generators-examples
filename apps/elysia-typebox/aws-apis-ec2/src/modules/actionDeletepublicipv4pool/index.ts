import { Elysia, t } from 'elysia'
import { ActionDeletepublicipv4poolModel } from './model'

export const actionDeletepublicipv4pool = new Elysia()
  .get('/#Action=DeletePublicIpv4Pool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletepublicipv4poolModel.GET_DeletePublicIpv4PoolQuery,
    headers: ActionDeletepublicipv4poolModel.GET_DeletePublicIpv4PoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only.',
      operationId: 'GET_DeletePublicIpv4Pool',
    },
  })
  .post('/#Action=DeletePublicIpv4Pool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletepublicipv4poolModel.POST_DeletePublicIpv4PoolQuery,
    headers: ActionDeletepublicipv4poolModel.POST_DeletePublicIpv4PoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Delete a public IPv4 pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only.',
      operationId: 'POST_DeletePublicIpv4Pool',
    },
  })
