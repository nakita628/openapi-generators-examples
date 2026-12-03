import { Elysia, t } from 'elysia'
import { ActionSetsecuritygroupsModel } from './model'

export const actionSetsecuritygroups = new Elysia()
  .get('/#Action=SetSecurityGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetsecuritygroupsModel.GET_SetSecurityGroupsQuery,
    headers: ActionSetsecuritygroupsModel.GET_SetSecurityGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
      operationId: 'GET_SetSecurityGroups',
    },
  })
  .post('/#Action=SetSecurityGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetsecuritygroupsModel.POST_SetSecurityGroupsQuery,
    headers: ActionSetsecuritygroupsModel.POST_SetSecurityGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
      operationId: 'POST_SetSecurityGroups',
    },
  })
