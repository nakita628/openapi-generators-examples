import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcendpointservicesModel } from './model'

export const actionDescribevpcendpointservices = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcEndpointServices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcendpointservicesModel.GET_DescribeVpcEndpointServicesQuery,
    headers: ActionDescribevpcendpointservicesModel.GET_DescribeVpcEndpointServicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes available services to which you can create a VPC endpoint.</p> <p>When the service provider and the consumer have different accounts in multiple Availability Zones, and the consumer views the VPC endpoint service information, the response only includes the common Availability Zones. For example, when the service provider account uses <code>us-east-1a</code> and <code>us-east-1c</code> and the consumer uses <code>us-east-1a</code> and <code>us-east-1b</code>, the response includes the VPC endpoint services in the common Availability Zone, <code>us-east-1a</code>.</p>',
      operationId: 'GET_DescribeVpcEndpointServices',
    },
  })
  .post('/#Action=DescribeVpcEndpointServices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcendpointservicesModel.POST_DescribeVpcEndpointServicesQuery,
    headers: ActionDescribevpcendpointservicesModel.POST_DescribeVpcEndpointServicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes available services to which you can create a VPC endpoint.</p> <p>When the service provider and the consumer have different accounts in multiple Availability Zones, and the consumer views the VPC endpoint service information, the response only includes the common Availability Zones. For example, when the service provider account uses <code>us-east-1a</code> and <code>us-east-1c</code> and the consumer uses <code>us-east-1a</code> and <code>us-east-1b</code>, the response includes the VPC endpoint services in the common Availability Zone, <code>us-east-1a</code>.</p>',
      operationId: 'POST_DescribeVpcEndpointServices',
    },
  })
