import { Elysia, t } from 'elysia'
import { ActionReleaseipampoolallocationModel } from './model'

export const actionReleaseipampoolallocation = new Elysia()
  .get('/#Action=ReleaseIpamPoolAllocation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReleaseipampoolallocationModel.GET_ReleaseIpamPoolAllocationQuery,
    headers: ActionReleaseipampoolallocationModel.GET_ReleaseIpamPoolAllocationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Release an allocation within an IPAM pool. You can only use this action to release manual allocations. To remove an allocation for a resource without deleting the resource, set its monitored state to false using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyIpamResourceCidr.html">ModifyIpamResourceCidr</a>. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/release-pool-alloc-ipam.html">Release an allocation</a> in the <i>Amazon VPC IPAM User Guide</i>. </p> <note> <p>All EC2 API actions follow an <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/query-api-troubleshooting.html#eventual-consistency">eventual consistency</a> model.</p> </note>',
      operationId: 'GET_ReleaseIpamPoolAllocation',
    },
  })
  .post('/#Action=ReleaseIpamPoolAllocation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReleaseipampoolallocationModel.POST_ReleaseIpamPoolAllocationQuery,
    headers: ActionReleaseipampoolallocationModel.POST_ReleaseIpamPoolAllocationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Release an allocation within an IPAM pool. You can only use this action to release manual allocations. To remove an allocation for a resource without deleting the resource, set its monitored state to false using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyIpamResourceCidr.html">ModifyIpamResourceCidr</a>. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/release-pool-alloc-ipam.html">Release an allocation</a> in the <i>Amazon VPC IPAM User Guide</i>. </p> <note> <p>All EC2 API actions follow an <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/query-api-troubleshooting.html#eventual-consistency">eventual consistency</a> model.</p> </note>',
      operationId: 'POST_ReleaseIpamPoolAllocation',
    },
  })
