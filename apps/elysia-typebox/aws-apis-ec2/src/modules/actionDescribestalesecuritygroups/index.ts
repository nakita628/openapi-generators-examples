import { Elysia, t } from 'elysia'
import { ActionDescribestalesecuritygroupsModel } from './model'

export const actionDescribestalesecuritygroups = new Elysia()
  .get('/#Action=DescribeStaleSecurityGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestalesecuritygroupsModel.GET_DescribeStaleSecurityGroupsQuery,
    headers: ActionDescribestalesecuritygroupsModel.GET_DescribeStaleSecurityGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '[VPC only] Describes the stale security group rules for security groups in a specified VPC. Rules are stale when they reference a deleted security group in the same VPC or in a peer VPC, or if they reference a security group in a peer VPC for which the VPC peering connection has been deleted.',
      operationId: 'GET_DescribeStaleSecurityGroups',
    },
  })
  .post('/#Action=DescribeStaleSecurityGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestalesecuritygroupsModel.POST_DescribeStaleSecurityGroupsQuery,
    headers: ActionDescribestalesecuritygroupsModel.POST_DescribeStaleSecurityGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '[VPC only] Describes the stale security group rules for security groups in a specified VPC. Rules are stale when they reference a deleted security group in the same VPC or in a peer VPC, or if they reference a security group in a peer VPC for which the VPC peering connection has been deleted.',
      operationId: 'POST_DescribeStaleSecurityGroups',
    },
  })
