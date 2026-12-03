import { Elysia, t } from 'elysia'
import { ActionDeletevpcendpointserviceconfigurationsModel } from './model'

export const actionDeletevpcendpointserviceconfigurations = new Elysia()
  .get('/#Action=DeleteVpcEndpointServiceConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletevpcendpointserviceconfigurationsModel.GET_DeleteVpcEndpointServiceConfigurationsQuery,
    headers:
      ActionDeletevpcendpointserviceconfigurationsModel.GET_DeleteVpcEndpointServiceConfigurationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified VPC endpoint service configurations. Before you can delete an endpoint service configuration, you must reject any <code>Available</code> or <code>PendingAcceptance</code> interface endpoint connections that are attached to the service.',
      operationId: 'GET_DeleteVpcEndpointServiceConfigurations',
    },
  })
  .post('/#Action=DeleteVpcEndpointServiceConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletevpcendpointserviceconfigurationsModel.POST_DeleteVpcEndpointServiceConfigurationsQuery,
    headers:
      ActionDeletevpcendpointserviceconfigurationsModel.POST_DeleteVpcEndpointServiceConfigurationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified VPC endpoint service configurations. Before you can delete an endpoint service configuration, you must reject any <code>Available</code> or <code>PendingAcceptance</code> interface endpoint connections that are attached to the service.',
      operationId: 'POST_DeleteVpcEndpointServiceConfigurations',
    },
  })
