import { Elysia, t } from 'elysia'
import { ActionDescribesecuritygroupreferencesModel } from './model'

export const actionDescribesecuritygroupreferences = new Elysia()
  .get('/#Action=DescribeSecurityGroupReferences', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesecuritygroupreferencesModel.GET_DescribeSecurityGroupReferencesQuery,
    headers: ActionDescribesecuritygroupreferencesModel.GET_DescribeSecurityGroupReferencesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "[VPC only] Describes the VPCs on the other side of a VPC peering connection that are referencing the security groups you've specified in this request.",
      operationId: 'GET_DescribeSecurityGroupReferences',
    },
  })
  .post('/#Action=DescribeSecurityGroupReferences', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesecuritygroupreferencesModel.POST_DescribeSecurityGroupReferencesQuery,
    headers: ActionDescribesecuritygroupreferencesModel.POST_DescribeSecurityGroupReferencesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "[VPC only] Describes the VPCs on the other side of a VPC peering connection that are referencing the security groups you've specified in this request.",
      operationId: 'POST_DescribeSecurityGroupReferences',
    },
  })
