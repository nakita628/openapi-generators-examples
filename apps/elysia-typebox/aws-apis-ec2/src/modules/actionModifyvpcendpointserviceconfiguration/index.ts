import { Elysia, t } from 'elysia'
import { ActionModifyvpcendpointserviceconfigurationModel } from './model'

export const actionModifyvpcendpointserviceconfiguration = new Elysia()
  .get('/#Action=ModifyVpcEndpointServiceConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyvpcendpointserviceconfigurationModel.GET_ModifyVpcEndpointServiceConfigurationQuery,
    headers:
      ActionModifyvpcendpointserviceconfigurationModel.GET_ModifyVpcEndpointServiceConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the attributes of your VPC endpoint service configuration. You can change the Network Load Balancers or Gateway Load Balancers for your service, and you can specify whether acceptance is required for requests to connect to your endpoint service through an interface VPC endpoint.</p> <p>If you set or modify the private DNS name, you must prove that you own the private DNS domain name.</p>',
      operationId: 'GET_ModifyVpcEndpointServiceConfiguration',
    },
  })
  .post('/#Action=ModifyVpcEndpointServiceConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyvpcendpointserviceconfigurationModel.POST_ModifyVpcEndpointServiceConfigurationQuery,
    headers:
      ActionModifyvpcendpointserviceconfigurationModel.POST_ModifyVpcEndpointServiceConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the attributes of your VPC endpoint service configuration. You can change the Network Load Balancers or Gateway Load Balancers for your service, and you can specify whether acceptance is required for requests to connect to your endpoint service through an interface VPC endpoint.</p> <p>If you set or modify the private DNS name, you must prove that you own the private DNS domain name.</p>',
      operationId: 'POST_ModifyVpcEndpointServiceConfiguration',
    },
  })
