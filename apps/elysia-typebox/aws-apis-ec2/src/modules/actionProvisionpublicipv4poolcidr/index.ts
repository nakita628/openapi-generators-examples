import { Elysia, t } from 'elysia'
import { ActionProvisionpublicipv4poolcidrModel } from './model'

export const actionProvisionpublicipv4poolcidr = new Elysia()
  .get('/#Action=ProvisionPublicIpv4PoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionProvisionpublicipv4poolcidrModel.GET_ProvisionPublicIpv4PoolCidrQuery,
    headers: ActionProvisionpublicipv4poolcidrModel.GET_ProvisionPublicIpv4PoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provision a CIDR to a public IPv4 pool.</p> <p>For more information about IPAM, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
      operationId: 'GET_ProvisionPublicIpv4PoolCidr',
    },
  })
  .post('/#Action=ProvisionPublicIpv4PoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionProvisionpublicipv4poolcidrModel.POST_ProvisionPublicIpv4PoolCidrQuery,
    headers: ActionProvisionpublicipv4poolcidrModel.POST_ProvisionPublicIpv4PoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provision a CIDR to a public IPv4 pool.</p> <p>For more information about IPAM, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
      operationId: 'POST_ProvisionPublicIpv4PoolCidr',
    },
  })
