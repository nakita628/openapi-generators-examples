import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcendpointserviceconfigurationsModel } from './model'

export const actionDescribevpcendpointserviceconfigurations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcEndpointServiceConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribevpcendpointserviceconfigurationsModel.GET_DescribeVpcEndpointServiceConfigurationsQuery,
    headers:
      ActionDescribevpcendpointserviceconfigurationsModel.GET_DescribeVpcEndpointServiceConfigurationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the VPC endpoint service configurations in your account (your services).',
      operationId: 'GET_DescribeVpcEndpointServiceConfigurations',
    },
  })
  .post('/#Action=DescribeVpcEndpointServiceConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribevpcendpointserviceconfigurationsModel.POST_DescribeVpcEndpointServiceConfigurationsQuery,
    headers:
      ActionDescribevpcendpointserviceconfigurationsModel.POST_DescribeVpcEndpointServiceConfigurationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the VPC endpoint service configurations in your account (your services).',
      operationId: 'POST_DescribeVpcEndpointServiceConfigurations',
    },
  })
