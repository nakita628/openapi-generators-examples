import { Elysia, t } from 'elysia'
import {
  LoadBalancerAttributeSchema,
  LoadBalancerAttributeKeySchema,
  LoadBalancerAttributeValueSchema,
} from '../../components/schemas'
import { ActionModifyloadbalancerattributesModel } from './model'

export const actionModifyloadbalancerattributes = new Elysia()
  .model({
    LoadBalancerAttribute: LoadBalancerAttributeSchema,
    LoadBalancerAttributeKey: LoadBalancerAttributeKeySchema,
    LoadBalancerAttributeValue: LoadBalancerAttributeValueSchema,
  })
  .get('/#Action=ModifyLoadBalancerAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyloadbalancerattributesModel.GET_ModifyLoadBalancerAttributesQuery,
    headers: ActionModifyloadbalancerattributesModel.GET_ModifyLoadBalancerAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
      operationId: 'GET_ModifyLoadBalancerAttributes',
    },
  })
  .post('/#Action=ModifyLoadBalancerAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyloadbalancerattributesModel.POST_ModifyLoadBalancerAttributesQuery,
    headers: ActionModifyloadbalancerattributesModel.POST_ModifyLoadBalancerAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.</p>",
      operationId: 'POST_ModifyLoadBalancerAttributes',
    },
  })
