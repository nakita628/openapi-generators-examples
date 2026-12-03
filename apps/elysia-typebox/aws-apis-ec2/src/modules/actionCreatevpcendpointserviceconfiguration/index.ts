import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatevpcendpointserviceconfigurationModel } from './model'

export const actionCreatevpcendpointserviceconfiguration = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateVpcEndpointServiceConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatevpcendpointserviceconfigurationModel.GET_CreateVpcEndpointServiceConfigurationQuery,
    headers:
      ActionCreatevpcendpointserviceconfigurationModel.GET_CreateVpcEndpointServiceConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a VPC endpoint service to which service consumers (Amazon Web Services accounts, users, and IAM roles) can connect.</p> <p>Before you create an endpoint service, you must create one of the following for your service:</p> <ul> <li> <p>A <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/">Network Load Balancer</a>. Service consumers connect to your service using an interface endpoint.</p> </li> <li> <p>A <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/">Gateway Load Balancer</a>. Service consumers connect to your service using a Gateway Load Balancer endpoint.</p> </li> </ul> <p>If you set the private DNS name, you must prove that you own the private DNS domain name.</p> <p>For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.</p>',
      operationId: 'GET_CreateVpcEndpointServiceConfiguration',
    },
  })
  .post('/#Action=CreateVpcEndpointServiceConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatevpcendpointserviceconfigurationModel.POST_CreateVpcEndpointServiceConfigurationQuery,
    headers:
      ActionCreatevpcendpointserviceconfigurationModel.POST_CreateVpcEndpointServiceConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a VPC endpoint service to which service consumers (Amazon Web Services accounts, users, and IAM roles) can connect.</p> <p>Before you create an endpoint service, you must create one of the following for your service:</p> <ul> <li> <p>A <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/">Network Load Balancer</a>. Service consumers connect to your service using an interface endpoint.</p> </li> <li> <p>A <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/">Gateway Load Balancer</a>. Service consumers connect to your service using a Gateway Load Balancer endpoint.</p> </li> </ul> <p>If you set the private DNS name, you must prove that you own the private DNS domain name.</p> <p>For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.</p>',
      operationId: 'POST_CreateVpcEndpointServiceConfiguration',
    },
  })
