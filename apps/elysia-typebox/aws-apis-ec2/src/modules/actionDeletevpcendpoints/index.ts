import { Elysia, t } from 'elysia'
import { ActionDeletevpcendpointsModel } from './model'

export const actionDeletevpcendpoints = new Elysia()
  .get('/#Action=DeleteVpcEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpcendpointsModel.GET_DeleteVpcEndpointsQuery,
    headers: ActionDeletevpcendpointsModel.GET_DeleteVpcEndpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified VPC endpoints.</p> <p>When you delete a gateway endpoint, we delete the endpoint routes in the route tables for the endpoint.</p> <p>When you delete a Gateway Load Balancer endpoint, we delete its endpoint network interfaces. You can only delete Gateway Load Balancer endpoints when the routes that are associated with the endpoint are deleted.</p> <p>When you delete an interface endpoint, we delete its endpoint network interfaces.</p>',
      operationId: 'GET_DeleteVpcEndpoints',
    },
  })
  .post('/#Action=DeleteVpcEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpcendpointsModel.POST_DeleteVpcEndpointsQuery,
    headers: ActionDeletevpcendpointsModel.POST_DeleteVpcEndpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified VPC endpoints.</p> <p>When you delete a gateway endpoint, we delete the endpoint routes in the route tables for the endpoint.</p> <p>When you delete a Gateway Load Balancer endpoint, we delete its endpoint network interfaces. You can only delete Gateway Load Balancer endpoints when the routes that are associated with the endpoint are deleted.</p> <p>When you delete an interface endpoint, we delete its endpoint network interfaces.</p>',
      operationId: 'POST_DeleteVpcEndpoints',
    },
  })
