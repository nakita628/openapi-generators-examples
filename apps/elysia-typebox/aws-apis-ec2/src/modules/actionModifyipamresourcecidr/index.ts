import { Elysia, t } from 'elysia'
import { ActionModifyipamresourcecidrModel } from './model'

export const actionModifyipamresourcecidr = new Elysia()
  .get('/#Action=ModifyIpamResourceCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipamresourcecidrModel.GET_ModifyIpamResourceCidrQuery,
    headers: ActionModifyipamresourcecidrModel.GET_ModifyIpamResourceCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modify a resource CIDR. You can use this action to transfer resource CIDRs between scopes and ignore resource CIDRs that you do not want to manage. If set to false, the resource will not be tracked for overlap, it cannot be auto-imported into a pool, and it will be removed from any pool it has an allocation in.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/move-resource-ipam.html">Move resource CIDRs between scopes</a> and <a href="https://docs.aws.amazon.com/vpc/latest/ipam/change-monitoring-state-ipam.html">Change the monitoring state of resource CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
      operationId: 'GET_ModifyIpamResourceCidr',
    },
  })
  .post('/#Action=ModifyIpamResourceCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipamresourcecidrModel.POST_ModifyIpamResourceCidrQuery,
    headers: ActionModifyipamresourcecidrModel.POST_ModifyIpamResourceCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modify a resource CIDR. You can use this action to transfer resource CIDRs between scopes and ignore resource CIDRs that you do not want to manage. If set to false, the resource will not be tracked for overlap, it cannot be auto-imported into a pool, and it will be removed from any pool it has an allocation in.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/move-resource-ipam.html">Move resource CIDRs between scopes</a> and <a href="https://docs.aws.amazon.com/vpc/latest/ipam/change-monitoring-state-ipam.html">Change the monitoring state of resource CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
      operationId: 'POST_ModifyIpamResourceCidr',
    },
  })
