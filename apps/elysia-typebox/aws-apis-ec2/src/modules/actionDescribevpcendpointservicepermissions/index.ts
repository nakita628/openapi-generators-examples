import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcendpointservicepermissionsModel } from './model'

export const actionDescribevpcendpointservicepermissions = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcEndpointServicePermissions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribevpcendpointservicepermissionsModel.GET_DescribeVpcEndpointServicePermissionsQuery,
    headers:
      ActionDescribevpcendpointservicepermissionsModel.GET_DescribeVpcEndpointServicePermissionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the principals (service consumers) that are permitted to discover your VPC endpoint service.',
      operationId: 'GET_DescribeVpcEndpointServicePermissions',
    },
  })
  .post('/#Action=DescribeVpcEndpointServicePermissions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribevpcendpointservicepermissionsModel.POST_DescribeVpcEndpointServicePermissionsQuery,
    headers:
      ActionDescribevpcendpointservicepermissionsModel.POST_DescribeVpcEndpointServicePermissionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the principals (service consumers) that are permitted to discover your VPC endpoint service.',
      operationId: 'POST_DescribeVpcEndpointServicePermissions',
    },
  })
