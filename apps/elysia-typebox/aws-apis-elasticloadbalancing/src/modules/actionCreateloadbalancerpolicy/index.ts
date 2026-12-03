import { Elysia, t } from 'elysia'
import {
  AttributeNameSchema,
  AttributeValueSchema,
  PolicyAttributeSchema,
} from '../../components/schemas'
import { ActionCreateloadbalancerpolicyModel } from './model'

export const actionCreateloadbalancerpolicy = new Elysia()
  .model({
    AttributeName: AttributeNameSchema,
    AttributeValue: AttributeValueSchema,
    PolicyAttribute: PolicyAttributeSchema,
  })
  .get('/#Action=CreateLoadBalancerPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateloadbalancerpolicyModel.GET_CreateLoadBalancerPolicyQuery,
    headers: ActionCreateloadbalancerpolicyModel.GET_CreateLoadBalancerPolicyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
      operationId: 'GET_CreateLoadBalancerPolicy',
    },
  })
  .post('/#Action=CreateLoadBalancerPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateloadbalancerpolicyModel.POST_CreateLoadBalancerPolicyQuery,
    headers: ActionCreateloadbalancerpolicyModel.POST_CreateLoadBalancerPolicyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
      operationId: 'POST_CreateLoadBalancerPolicy',
    },
  })
