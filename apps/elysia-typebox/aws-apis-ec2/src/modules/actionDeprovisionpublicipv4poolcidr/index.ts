import { Elysia, t } from 'elysia'
import { ActionDeprovisionpublicipv4poolcidrModel } from './model'

export const actionDeprovisionpublicipv4poolcidr = new Elysia()
  .get('/#Action=DeprovisionPublicIpv4PoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeprovisionpublicipv4poolcidrModel.GET_DeprovisionPublicIpv4PoolCidrQuery,
    headers: ActionDeprovisionpublicipv4poolcidrModel.GET_DeprovisionPublicIpv4PoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deprovision a CIDR from a public IPv4 pool.',
      operationId: 'GET_DeprovisionPublicIpv4PoolCidr',
    },
  })
  .post('/#Action=DeprovisionPublicIpv4PoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeprovisionpublicipv4poolcidrModel.POST_DeprovisionPublicIpv4PoolCidrQuery,
    headers: ActionDeprovisionpublicipv4poolcidrModel.POST_DeprovisionPublicIpv4PoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deprovision a CIDR from a public IPv4 pool.',
      operationId: 'POST_DeprovisionPublicIpv4PoolCidr',
    },
  })
