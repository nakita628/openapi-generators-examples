import { Elysia, t } from 'elysia'
import { ActionDeleteipampoolModel } from './model'

export const actionDeleteipampool = new Elysia()
  .get('/#Action=DeleteIpamPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteipampoolModel.GET_DeleteIpamPoolQuery,
    headers: ActionDeleteipampoolModel.GET_DeleteIpamPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Delete an IPAM pool.</p> <note> <p>You cannot delete an IPAM pool if there are allocations in it or CIDRs provisioned to it. To release allocations, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ReleaseIpamPoolAllocation.html">ReleaseIpamPoolAllocation</a>. To deprovision pool CIDRs, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeprovisionIpamPoolCidr.html">DeprovisionIpamPoolCidr</a>.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-pool-ipam.html">Delete a pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'GET_DeleteIpamPool',
    },
  })
  .post('/#Action=DeleteIpamPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteipampoolModel.POST_DeleteIpamPoolQuery,
    headers: ActionDeleteipampoolModel.POST_DeleteIpamPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Delete an IPAM pool.</p> <note> <p>You cannot delete an IPAM pool if there are allocations in it or CIDRs provisioned to it. To release allocations, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ReleaseIpamPoolAllocation.html">ReleaseIpamPoolAllocation</a>. To deprovision pool CIDRs, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeprovisionIpamPoolCidr.html">DeprovisionIpamPoolCidr</a>.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-pool-ipam.html">Delete a pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'POST_DeleteIpamPool',
    },
  })
