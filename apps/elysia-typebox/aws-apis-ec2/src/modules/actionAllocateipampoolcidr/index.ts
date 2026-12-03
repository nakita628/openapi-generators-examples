import { Elysia, t } from 'elysia'
import { ActionAllocateipampoolcidrModel } from './model'

export const actionAllocateipampoolcidr = new Elysia()
  .get('/#Action=AllocateIpamPoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAllocateipampoolcidrModel.GET_AllocateIpamPoolCidrQuery,
    headers: ActionAllocateipampoolcidrModel.GET_AllocateIpamPoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Allocate a CIDR from an IPAM pool. In IPAM, an allocation is a CIDR assignment from an IPAM pool to another IPAM pool or to a resource. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/allocate-cidrs-ipam.html">Allocate CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.</p> <note> <p>This action creates an allocation with strong consistency. The returned CIDR will not overlap with any other allocations from the same pool.</p> </note>',
      operationId: 'GET_AllocateIpamPoolCidr',
    },
  })
  .post('/#Action=AllocateIpamPoolCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAllocateipampoolcidrModel.POST_AllocateIpamPoolCidrQuery,
    headers: ActionAllocateipampoolcidrModel.POST_AllocateIpamPoolCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Allocate a CIDR from an IPAM pool. In IPAM, an allocation is a CIDR assignment from an IPAM pool to another IPAM pool or to a resource. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/allocate-cidrs-ipam.html">Allocate CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.</p> <note> <p>This action creates an allocation with strong consistency. The returned CIDR will not overlap with any other allocations from the same pool.</p> </note>',
      operationId: 'POST_AllocateIpamPoolCidr',
    },
  })
