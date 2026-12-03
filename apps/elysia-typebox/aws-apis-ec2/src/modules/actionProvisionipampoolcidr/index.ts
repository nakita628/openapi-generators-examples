import { Elysia, t } from 'elysia'
import { StringSchema } from '../../components/schemas'
import { ActionProvisionipampoolcidrModel } from './model'

export const actionProvisionipampoolcidr = new Elysia()
  .model({ String: StringSchema })
  .get('/#Action=ProvisionIpamPoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionProvisionipampoolcidrModel.GET_ProvisionIpamPoolCidrQuery,
    headers: ActionProvisionipampoolcidrModel.GET_ProvisionIpamPoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/prov-cidr-ipam.html">Provision CIDRs to pools</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'GET_ProvisionIpamPoolCidr',
    },
  })
  .post('/#Action=ProvisionIpamPoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionProvisionipampoolcidrModel.POST_ProvisionIpamPoolCidrQuery,
    headers: ActionProvisionipampoolcidrModel.POST_ProvisionIpamPoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/prov-cidr-ipam.html">Provision CIDRs to pools</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'POST_ProvisionIpamPoolCidr',
    },
  })
