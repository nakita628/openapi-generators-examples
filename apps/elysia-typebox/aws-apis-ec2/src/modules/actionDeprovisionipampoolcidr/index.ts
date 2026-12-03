import { Elysia, t } from 'elysia'
import { ActionDeprovisionipampoolcidrModel } from './model'

export const actionDeprovisionipampoolcidr = new Elysia()
  .get('/#Action=DeprovisionIpamPoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeprovisionipampoolcidrModel.GET_DeprovisionIpamPoolCidrQuery,
    headers: ActionDeprovisionipampoolcidrModel.GET_DeprovisionIpamPoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that has a source pool, the CIDR is recycled back into the source pool. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/depro-pool-cidr-ipam.html">Deprovision pool CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.',
      operationId: 'GET_DeprovisionIpamPoolCidr',
    },
  })
  .post('/#Action=DeprovisionIpamPoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeprovisionipampoolcidrModel.POST_DeprovisionIpamPoolCidrQuery,
    headers: ActionDeprovisionipampoolcidrModel.POST_DeprovisionIpamPoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that has a source pool, the CIDR is recycled back into the source pool. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/depro-pool-cidr-ipam.html">Deprovision pool CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.',
      operationId: 'POST_DeprovisionIpamPoolCidr',
    },
  })
